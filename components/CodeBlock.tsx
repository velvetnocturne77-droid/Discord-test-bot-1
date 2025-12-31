
import React, { useState } from 'react';
import { Copy, Check, FileCode } from 'lucide-react';

interface Props {
  title: string;
  language: string;
}

export const CodeBlock: React.FC<Props> = ({ title, language }) => {
  const [copied, setCopied] = useState(false);

  const getCode = (t: string) => {
    if (t.includes('bot.js')) return BOT_JS;
    if (t.includes('database.js')) return DB_JS;
    if (t.includes('package.json')) return PKG_JSON;
    return '';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode(title));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0b0d14] border border-white/5 rounded-2xl overflow-hidden">
      <div className="bg-white/5 px-4 py-3 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
          <FileCode size={16} />
          {title}
        </div>
        <button 
          onClick={handleCopy}
          className="text-gray-500 hover:text-white transition-colors p-1"
        >
          {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
        </button>
      </div>
      <pre className="p-6 overflow-x-auto text-xs md:text-sm font-mono text-gray-300 leading-relaxed scrollbar-thin scrollbar-thumb-white/10">
        <code>{getCode(title)}</code>
      </pre>
    </div>
  );
};

const BOT_JS = `// REQUIRED: npm install discord.js better-sqlite3 dotenv
const { Client, GatewayIntentBits, Partials, Collection, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionsBitField } = require('discord.js');
const db = require('./database.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates
    ],
    partials: [Partials.Channel, Partials.Message, Partials.User]
});

const PREFIX = '!!';
const XP_COOLDOWN = new Set();
const ACTIVE_PVCS = new Map(); // voiceChannelID -> ownerID

client.on('ready', () => {
    console.log(\`Logged in as \${client.user.tag}!\`);
    db.init(); // Ensure database tables exist
});

// 1. WELCOME SYSTEM
client.on('guildMemberAdd', async (member) => {
    const config = db.getGuildConfig(member.guild.id);
    if (!config?.welcome_channel) return;

    const channel = member.guild.channels.cache.get(config.welcome_channel);
    if (channel) {
        let msg = config.welcome_message || "Welcome {user} to {guild}! 🎉";
        msg = msg.replace('{user}', \`\${member}\`).replace('{guild}', member.guild.name);
        channel.send(msg);
    }
});

// 2. TEXT RELAY & LEVELING
client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.guild) return;

    // XP Logic
    if (!XP_COOLDOWN.has(message.author.id)) {
        const xpGain = Math.floor(Math.random() * 11) + 15; // 15-25 XP
        const { leveledUp, newLevel } = db.addXP(message.guild.id, message.author.id, xpGain);
        
        if (leveledUp) {
            const config = db.getGuildConfig(message.guild.id);
            const channel = message.guild.channels.cache.get(config?.level_channel) || message.channel;
            channel.send(\`GG \${message.author}! You leveled up to **Level \${newLevel}**! 🚀\`);
        }
        
        XP_COOLDOWN.add(message.author.id);
        setTimeout(() => XP_COOLDOWN.delete(message.author.id), 60000); // 1 min cooldown
    }

    if (!message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // !!text <message>
    if (command === 'text') {
        const relayMsg = args.join(' ');
        if (!relayMsg) return message.reply("Please provide text to relay!");
        await message.delete();
        message.channel.send(relayMsg);
    }

    // !!rank
    if (command === 'rank') {
        const data = db.getUser(message.guild.id, message.author.id);
        const embed = new EmbedBuilder()
            .setTitle(\`Rank for \${message.author.username}\`)
            .setColor(0x6366f1)
            .addFields(
                { name: 'Level', value: \`\${data.level}\`, inline: true },
                { name: 'XP', value: \`\${data.xp}\`, inline: true }
            );
        message.reply({ embeds: [embed] });
    }

    // !!setlevelchannel
    if (command === 'setlevelchannel') {
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;
        const channel = message.mentions.channels.first();
        if (!channel) return message.reply("Mention a channel!");
        db.updateGuildConfig(message.guild.id, { level_channel: channel.id });
        message.reply(\`Level-up messages will now be sent in \${channel}\`);
    }
});

// 3. PRIVATE VOICE CHANNEL (PVC) SYSTEM
client.on('voiceStateUpdate', async (oldState, newState) => {
    const user = newState.member;
    const guild = newState.guild;
    const config = db.getGuildConfig(guild.id);

    // Join to Create
    if (newState.channelId === config?.pvc_join_id) {
        const category = guild.channels.cache.get(config.pvc_category_id);
        const vcName = \`🔐 \${user.user.username}'s Room\`;

        const newVC = await guild.channels.create({
            name: vcName,
            type: ChannelType.GuildVoice,
            parent: category?.id || null,
            permissionOverwrites: [
                { id: user.id, allow: [PermissionsBitField.Flags.ManageChannels, PermissionsBitField.Flags.MoveMembers] }
            ]
        });

        ACTIVE_PVCS.set(newVC.id, user.id);
        await user.voice.setChannel(newVC);

        // Send Controls
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('pvc_lock').setLabel('Lock/Unlock').setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('pvc_limit').setLabel('Set Limit').setStyle(ButtonStyle.Secondary),
            new ButtonBuilder().setCustomId('pvc_rename').setLabel('Rename').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId('pvc_delete').setLabel('Delete').setStyle(ButtonStyle.Danger)
        );
        newVC.send({ content: \`Welcome \${user}! Use buttons below to manage your channel.\`, components: [row] });
    }

    // Deletion when empty
    if (oldState.channelId && ACTIVE_PVCS.has(oldState.channelId)) {
        const vc = oldState.channel;
        if (vc && vc.members.size === 0) {
            ACTIVE_PVCS.delete(vc.id);
            await vc.delete();
        }
    }
});

client.login(process.env.TOKEN);`;

const DB_JS = `const Database = require('better-sqlite3');
const db = new Database('bot_data.db');

module.exports = {
    init: () => {
        db.prepare(\`CREATE TABLE IF NOT EXISTS guild_configs (
            guild_id TEXT PRIMARY KEY,
            welcome_channel TEXT,
            welcome_message TEXT,
            level_channel TEXT,
            pvc_category_id TEXT,
            pvc_join_id TEXT
        )\`).run();

        db.prepare(\`CREATE TABLE IF NOT EXISTS users (
            guild_id TEXT,
            user_id TEXT,
            xp INTEGER DEFAULT 0,
            level INTEGER DEFAULT 1,
            PRIMARY KEY (guild_id, user_id)
        )\`).run();
    },

    getGuildConfig: (guildId) => {
        return db.prepare('SELECT * FROM guild_configs WHERE guild_id = ?').get(guildId);
    },

    updateGuildConfig: (guildId, data) => {
        const current = db.prepare('SELECT * FROM guild_configs WHERE guild_id = ?').get(guildId);
        if (!current) {
            db.prepare('INSERT INTO guild_configs (guild_id) VALUES (?)').run(guildId);
        }
        for (const [key, value] of Object.entries(data)) {
            db.prepare(\`UPDATE guild_configs SET \${key} = ? WHERE guild_id = ?\`).run(value, guildId);
        }
    },

    getUser: (guildId, userId) => {
        let user = db.prepare('SELECT * FROM users WHERE guild_id = ? AND user_id = ?').get(guildId, userId);
        if (!user) {
            db.prepare('INSERT INTO users (guild_id, user_id) VALUES (?, ?)').run(guildId, userId);
            user = { guild_id: guildId, user_id: userId, xp: 0, level: 1 };
        }
        return user;
    },

    addXP: (guildId, userId, amount) => {
        const user = module.exports.getUser(guildId, userId);
        const newXP = user.xp + amount;
        const nextLevelXP = user.level * user.level * 100;
        
        let leveledUp = false;
        let newLevel = user.level;

        if (newXP >= nextLevelXP) {
            newLevel++;
            leveledUp = true;
        }

        db.prepare('UPDATE users SET xp = ?, level = ? WHERE guild_id = ? AND user_id = ?')
          .run(newXP, newLevel, guildId, userId);
          
        return { leveledUp, newLevel };
    }
};`;

const PKG_JSON = `{
  "name": "nexus-core-bot",
  "version": "1.0.0",
  "description": "Discord Bot for Railway",
  "main": "bot.js",
  "scripts": {
    "start": "node bot.js",
    "production": "pm2 start bot.js --name 'nexus-bot'"
  },
  "dependencies": {
    "discord.js": "^14.13.0",
    "better-sqlite3": "^9.0.0",
    "dotenv": "^16.3.1"
  }
}`;
