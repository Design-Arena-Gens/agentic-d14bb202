"use client";

import { Fragment, useMemo, useState } from "react";
import {
  Bell,
  Compass,
  Hash,
  Headphones,
  Mic,
  MoreVertical,
  Paperclip,
  Pin,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SmilePlus,
  UserPlus,
} from "lucide-react";

type Presence = "online" | "idle" | "dnd" | "offline";

type Member = {
  id: string;
  name: string;
  role: string;
  status: Presence;
  avatarColor: string;
};

type Message = {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
};

type Channel = {
  id: string;
  name: string;
  type: "text" | "voice";
  description?: string;
  messages: Message[];
};

type ChannelCategory = {
  id: string;
  name: string;
  channels: Channel[];
};

type Server = {
  id: string;
  name: string;
  icon: string;
  accent: string;
  description: string;
  currentUserId: string;
  members: Member[];
  categories: ChannelCategory[];
};

const presenceLabel: Record<Presence, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

const statusRing: Record<Presence, string> = {
  online: "shadow-[0_0_0_2px_rgba(9,14,23,1)] after:absolute after:bottom-0 after:right-0 after:size-3 after:rounded-full after:bg-emerald-400 after:ring-2 after:ring-[#05070f]",
  idle: "shadow-[0_0_0_2px_rgba(9,14,23,1)] after:absolute after:bottom-0 after:right-0 after:size-3 after:rounded-full after:bg-amber-400 after:ring-2 after:ring-[#05070f]",
  dnd: "shadow-[0_0_0_2px_rgba(9,14,23,1)] after:absolute after:bottom-0 after:right-0 after:size-3 after:rounded-full after:bg-rose-500 after:ring-2 after:ring-[#05070f]",
  offline:
    "opacity-60 shadow-[0_0_0_2px_rgba(9,14,23,1)] after:absolute after:bottom-0 after:right-0 after:size-3 after:rounded-full after:bg-slate-600 after:ring-2 after:ring-[#05070f]",
};

const presenceSortOrder: Presence[] = ["online", "idle", "dnd", "offline"];

const formatTimestamp = (value: string) => {
  const date = new Date(value);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDayLabel = (value: string) => {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const isToday =
    date.toDateString() === today.toDateString() ? "Today" : undefined;
  const isYesterday =
    date.toDateString() === yesterday.toDateString() ? "Yesterday" : undefined;

  if (isToday) return `${isToday} • ${date.toLocaleDateString()}`;
  if (isYesterday) return `${isYesterday} • ${date.toLocaleDateString()}`;
  return date.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
};

const statusChip = (status: Presence) => {
  switch (status) {
    case "online":
      return "bg-emerald-500/15 text-emerald-300";
    case "idle":
      return "bg-amber-500/15 text-amber-300";
    case "dnd":
      return "bg-rose-500/15 text-rose-300";
    default:
      return "bg-slate-500/10 text-slate-400";
  }
};

const createServers = (): Server[] => [
  {
    id: "nebula-labs",
    name: "Nebula Labs",
    icon: "NL",
    accent: "from-indigo-500 to-purple-500",
    description: "Designing the future of immersive tools.",
    currentUserId: "user-000",
    members: [
      {
        id: "user-000",
        name: "You",
        role: "Host",
        status: "online",
        avatarColor: "#5561ff",
      },
      {
        id: "user-001",
        name: "Lina Calder",
        role: "Product Design",
        status: "online",
        avatarColor: "#22d3ee",
      },
      {
        id: "user-002",
        name: "Marco Silva",
        role: "Engineering Lead",
        status: "idle",
        avatarColor: "#f97316",
      },
      {
        id: "user-003",
        name: "Aya Nakamura",
        role: "Research",
        status: "dnd",
        avatarColor: "#ef4444",
      },
      {
        id: "user-004",
        name: "Theo Morgan",
        role: "Sound Design",
        status: "offline",
        avatarColor: "#a855f7",
      },
    ],
    categories: [
      {
        id: "general",
        name: "Welcome",
        channels: [
          {
            id: "announcements",
            name: "announcements",
            type: "text",
            description: "Studio updates, releases, and highlights.",
            messages: [
              {
                id: "msg-001",
                authorId: "user-001",
                content:
                  "Welcome to Nebula Labs ✨ Take a tour through the channels to get familiar with our current experiments.",
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
              },
              {
                id: "msg-002",
                authorId: "user-002",
                content:
                  "We just shipped the spatial audio toolkit. Check #deep-dive for patch notes and code samples.",
                timestamp: new Date(Date.now() - 1000 * 60 * 47).toISOString(),
              },
              {
                id: "msg-003",
                authorId: "user-000",
                content:
                  "Daily sync in 10 minutes. Bring your latest prototypes and notes.",
                timestamp: new Date(Date.now() - 1000 * 60 * 9).toISOString(),
              },
            ],
          },
          {
            id: "introductions",
            name: "introductions",
            type: "text",
            description: "Say hey, share what you're exploring lately.",
            messages: [
              {
                id: "msg-101",
                authorId: "user-003",
                content:
                  "I'm Aya, currently obsessed with adaptive lighting systems. Drop any inspirations you find!",
                timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
              },
              {
                id: "msg-102",
                authorId: "user-004",
                content:
                  "Hey folks—Theo here. Working on foley packs for scifi interfaces. Hit me if you need sound design.",
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
              },
            ],
          },
        ],
      },
      {
        id: "build",
        name: "Build Space",
        channels: [
          {
            id: "deep-dive",
            name: "deep-dive",
            type: "text",
            description: "Technical breakdowns, architecture decisions, and docs.",
            messages: [
              {
                id: "msg-201",
                authorId: "user-002",
                content:
                  "Pushed the audio spatialization pipeline refactor. Latency dropped by ~35ms on average devices.",
                timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
              },
              {
                id: "msg-202",
                authorId: "user-001",
                content:
                  "Documented the gesture kit. Feedback welcome before we open it to the community beta.",
                timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
              },
            ],
          },
          {
            id: "feedback-lounge",
            name: "feedback-lounge",
            type: "text",
            description: "Drop prototypes, get async critique from the crew.",
            messages: [
              {
                id: "msg-203",
                authorId: "user-001",
                content:
                  "Shared the onboarding walkthrough Figma. Would love thoughts on step 3 interactions.",
                timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
              },
              {
                id: "msg-204",
                authorId: "user-000",
                content:
                  "Uploaded a build with ambient haptics. Curious how it feels on Android devices.",
                timestamp: new Date(Date.now() - 1000 * 60 * 11).toISOString(),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "orbit-club",
    name: "Orbit Club",
    icon: "OC",
    accent: "from-cyan-400 to-emerald-500",
    description: "Community hub for creators experimenting with audio-first spaces.",
    currentUserId: "user-000",
    members: [
      {
        id: "user-000",
        name: "You",
        role: "Host",
        status: "online",
        avatarColor: "#5561ff",
      },
      {
        id: "user-101",
        name: "Nova Quinn",
        role: "Community Lead",
        status: "online",
        avatarColor: "#34d399",
      },
      {
        id: "user-102",
        name: "Wren Patel",
        role: "Artist",
        status: "idle",
        avatarColor: "#facc15",
      },
      {
        id: "user-103",
        name: "Sol Becker",
        role: "Moderator",
        status: "offline",
        avatarColor: "#fb7185",
      },
    ],
    categories: [
      {
        id: "welcome",
        name: "Welcome",
        channels: [
          {
            id: "station-briefing",
            name: "station-briefing",
            type: "text",
            description: "Community announcements & drop schedules.",
            messages: [
              {
                id: "msg-301",
                authorId: "user-101",
                content:
                  "Weekly listening party on Thursday. Submit tracks in #demo-hatch before Wednesday night.",
                timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
              },
            ],
          },
        ],
      },
      {
        id: "collab",
        name: "Collab Zone",
        channels: [
          {
            id: "demo-hatch",
            name: "demo-hatch",
            type: "text",
            description: "Share WIPs, loops, wild experiments.",
            messages: [
              {
                id: "msg-302",
                authorId: "user-102",
                content:
                  "Uploading a modular synth jam later tonight. Looking for vocalists open to layering texture.",
                timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
              },
            ],
          },
        ],
      },
    ],
  },
];

const flattenChannels = (server: Server | undefined) =>
  server?.categories.flatMap((category) => category.channels) ?? [];

const classNames = (...values: Array<string | undefined | false>) =>
  values.filter(Boolean).join(" ");

export default function Home() {
  const initialServers = useMemo(() => createServers(), []);
  const [servers, setServers] = useState<Server[]>(initialServers);
  const [selectedServerId, setSelectedServerId] = useState<string>(
    initialServers[0]?.id ?? "",
  );
  const [selectedChannelId, setSelectedChannelId] = useState<string>(() => {
    const firstServer = initialServers[0];
    const firstChannel = flattenChannels(firstServer)[0];
    return firstChannel?.id ?? "";
  });
  const [draft, setDraft] = useState("");

  const currentServer = useMemo(
    () => servers.find((server) => server.id === selectedServerId),
    [selectedServerId, servers],
  );

  const currentChannel = useMemo(() => {
    if (!currentServer) return undefined;
    return flattenChannels(currentServer).find(
      (channel) => channel.id === selectedChannelId,
    );
  }, [currentServer, selectedChannelId]);

  const sortedMembers = useMemo(() => {
    if (!currentServer) return [];
    return [...currentServer.members].sort((a, b) => {
      const order =
        presenceSortOrder.indexOf(a.status) -
        presenceSortOrder.indexOf(b.status);
      if (order !== 0) return order;
      return a.name.localeCompare(b.name);
    });
  }, [currentServer]);

  if (!currentServer || !currentChannel) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070f] text-slate-200">
        <div className="rounded-2xl border border-white/5 bg-[#070d1a]/70 px-10 py-12 text-center shadow-2xl shadow-blue-500/5">
          <h1 className="text-2xl font-semibold tracking-tight">
            Loading Nebula Chat…
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Preparing your stations. Refresh if this takes more than a moment.
          </p>
        </div>
      </div>
    );
  }

  const handleServerSwitch = (serverId: string) => {
    if (serverId === currentServer.id) return;
    setSelectedServerId(serverId);
    const nextServer = servers.find((server) => server.id === serverId);
    const fallbackChannel = flattenChannels(nextServer)[0];
    if (fallbackChannel) {
      setSelectedChannelId(fallbackChannel.id);
    }
  };

  const handleChannelSwitch = (channelId: string) => {
    setSelectedChannelId(channelId);
  };

  const handleSendMessage = () => {
    const content = draft.trim();
    if (!content) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      authorId: currentServer.currentUserId,
      content,
      timestamp: new Date().toISOString(),
    };

    setServers((prev) =>
      prev.map((server) => {
        if (server.id !== currentServer.id) return server;
        return {
          ...server,
          categories: server.categories.map((category) => ({
            ...category,
            channels: category.channels.map((channel) =>
              channel.id === currentChannel.id
                ? { ...channel, messages: [...channel.messages, message] }
                : channel,
            ),
          })),
        };
      }),
    );

    setDraft("");
  };

  const currentUser =
    currentServer.members.find(
      (member) => member.id === currentServer.currentUserId,
    ) ?? currentServer.members[0];

  return (
    <div className="flex min-h-screen bg-[#05070f] text-slate-100">
      <aside className="flex w-[84px] flex-col items-center gap-3 border-r border-white/5 bg-[#040b16]/90 px-3 py-5 backdrop-blur">
        <button
          className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 font-semibold text-slate-200 transition hover:rounded-2xl hover:from-indigo-500 hover:to-sky-500"
          type="button"
        >
          ⧉
        </button>
        <div className="h-px w-10 bg-white/5" />
        {servers.map((server) => {
          const isActive = server.id === currentServer.id;
          return (
            <button
              key={server.id}
              type="button"
              onClick={() => handleServerSwitch(server.id)}
              className={classNames(
                "relative flex h-12 w-12 items-center justify-center rounded-3xl text-sm font-semibold transition-all duration-200",
                isActive
                  ? "bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-slate-800/70 text-slate-300 hover:rounded-2xl hover:text-white hover:shadow-md hover:shadow-indigo-500/20",
              )}
            >
              <span>{server.icon}</span>
              {isActive && (
                <span className="absolute -left-3 h-10 w-1 rounded-full bg-indigo-400" />
              )}
            </button>
          );
        })}
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800/40 text-slate-300 transition hover:rounded-2xl hover:bg-emerald-500 hover:text-white"
        >
          <Plus size={20} />
        </button>
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800/40 text-slate-300 transition hover:rounded-2xl hover:bg-cyan-500 hover:text-white"
        >
          <Compass size={20} />
        </button>
      </aside>

      <aside className="flex w-64 flex-col border-r border-white/5 bg-[#070d1a]/80 backdrop-blur">
        <header className="flex items-center justify-between border-b border-white/5 px-4 py-4">
          <div>
            <h2 className="text-sm font-semibold">{currentServer.name}</h2>
            <p className="text-xs text-slate-400">{currentServer.description}</p>
          </div>
          <button
            type="button"
            className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
          >
            <Settings size={16} />
          </button>
        </header>
        <div className="px-4 py-3">
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              placeholder="Search this server"
              className="w-full rounded-xl border border-white/5 bg-[#050a18] py-2 pl-9 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
          {currentServer.categories.map((category) => (
            <div key={category.id} className="space-y-2">
              <div className="flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                <span>{category.name}</span>
                <button
                  type="button"
                  className="rounded p-1 text-slate-500 transition hover:text-slate-300"
                >
                  <Plus size={14} />
                </button>
              </div>
              <div className="space-y-1.5">
                {category.channels.map((channel) => {
                  const isActive = channel.id === currentChannel.id;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleChannelSwitch(channel.id)}
                      className={classNames(
                        "group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-all",
                        isActive
                          ? "bg-[#111b2e] text-slate-100 shadow-[0_0_0_1px_rgba(99,102,241,0.4)]"
                          : "text-slate-400 hover:bg-[#0d1526] hover:text-slate-100",
                      )}
                    >
                      <span className="flex items-center justify-center">
                        <Hash size={16} className="text-slate-500 group-hover:text-indigo-300" />
                      </span>
                      <div className="flex-1">
                        <p className="text-xs font-medium">{channel.name}</p>
                        {channel.description && (
                          <p className="text-[11px] text-slate-500">
                            {channel.description}
                          </p>
                        )}
                      </div>
                      <MoreVertical
                        size={14}
                        className="text-slate-600 opacity-0 transition group-hover:opacity-100"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <footer className="mt-auto space-y-3 border-t border-white/5 px-4 py-4">
          <div className="rounded-xl border border-white/5 bg-[#0b1324] px-3 py-3 text-xs text-slate-300">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-slate-500">
              <span>Voice Linked</span>
              <ShieldCheck size={14} className="text-indigo-300" />
            </div>
            <p className="mt-2 text-slate-200">Nebula Observatory</p>
            <p className="text-[11px] text-slate-500">Low orbit · 64 ms</p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-[#0d1629] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
              >
                <Mic size={16} />
              </button>
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-[#0d1629] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
              >
                <Headphones size={16} />
              </button>
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-[#0d1629] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
              >
                <Settings size={16} />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-[#0b1324] p-3">
            <div
              className={classNames(
                "relative flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white",
                statusRing[currentUser.status],
              )}
              style={{ background: currentUser.avatarColor }}
            >
              {currentUser.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-100">
                {currentUser.name}
              </p>
              <p className="text-xs text-slate-500">{currentUser.role}</p>
            </div>
            <button
              type="button"
              className="rounded-lg border border-white/10 bg-[#0d1629] p-2 text-slate-400 transition hover:border-rose-500/40 hover:text-rose-300"
            >
              <UserPlus size={16} />
            </button>
          </div>
        </footer>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/5 px-6 py-4">
          <div className="flex items-center gap-4">
            <Hash size={20} className="text-slate-500" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-semibold">{currentChannel.name}</h1>
                <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] text-indigo-300">
                  Live
                </span>
              </div>
              {currentChannel.description && (
                <p className="text-xs text-slate-500">
                  {currentChannel.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
            >
              <Bell size={16} />
            </button>
            <button
              type="button"
              className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
            >
              <Pin size={16} />
            </button>
            <button
              type="button"
              className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
            >
              <MoreVertical size={16} />
            </button>
          </div>
        </header>
        <div className="flex min-h-0 flex-1">
          <section className="flex min-w-0 flex-1 flex-col">
            <div className="relative flex-1 overflow-y-auto px-6 py-8">
              <div className="absolute inset-x-6 top-2">
                <div className="rounded-xl border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 via-transparent to-transparent px-4 py-3 text-xs text-indigo-200 backdrop-blur">
                  {currentServer.description}
                </div>
              </div>
              <div className="mt-16 space-y-6">
                {currentChannel.messages.map((message, index) => {
                  const author = currentServer.members.find(
                    (member) => member.id === message.authorId,
                  );
                  const previous = currentChannel.messages[index - 1];
                  const isNewDay =
                    !previous ||
                    new Date(previous.timestamp).toDateString() !==
                      new Date(message.timestamp).toDateString();

                  return (
                    <Fragment key={message.id}>
                      {isNewDay && (
                        <div className="relative flex items-center justify-center py-4">
                          <span className="relative z-10 rounded-full border border-white/10 bg-[#05070f] px-4 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                            {formatDayLabel(message.timestamp)}
                          </span>
                          <span className="absolute h-px w-full bg-white/5" />
                        </div>
                      )}
                      <article className="group relative flex gap-4 rounded-2xl border border-transparent p-3 transition hover:border-white/5 hover:bg-white/2">
                        <div
                          className={classNames(
                            "relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white",
                            statusRing[author?.status ?? "offline"],
                          )}
                          style={{ background: author?.avatarColor ?? "#1e293b" }}
                        >
                          {author?.name
                            ?.split(" ")
                            .map((part) => part[0])
                            .join("") ?? "??"}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-100">
                              {author?.name ?? "Unknown"}
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">
                              {author?.role ?? "Guest"}
                            </span>
                            <span className="text-xs text-slate-500">
                              {formatTimestamp(message.timestamp)}
                            </span>
                          </div>
                          <p className="whitespace-pre-wrap text-sm text-slate-200">
                            {message.content}
                          </p>
                          <div className="flex items-center gap-3 opacity-0 transition group-hover:opacity-100">
                            <button
                              type="button"
                              className="text-[11px] uppercase tracking-[0.2em] text-slate-500 transition hover:text-indigo-300"
                            >
                              React
                            </button>
                            <button
                              type="button"
                              className="text-[11px] uppercase tracking-[0.2em] text-slate-500 transition hover:text-indigo-300"
                            >
                              Reply
                            </button>
                            <button
                              type="button"
                              className="text-[11px] uppercase tracking-[0.2em] text-slate-500 transition hover:text-indigo-300"
                            >
                              Quote
                            </button>
                          </div>
                        </div>
                      </article>
                    </Fragment>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-white/5 bg-[#070d1a]/80 px-6 py-5 backdrop-blur">
              <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
                <span className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-[11px] text-indigo-200">
                  {currentChannel.messages.length} messages
                </span>
                <span>Press Enter to send · Shift + Enter for newline</span>
              </div>
              <div className="rounded-2xl border border-white/5 bg-[#050a18] p-3 shadow-[0_10px_40px_-30px_rgba(79,70,229,0.6)]">
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={`Message #${currentChannel.name}`}
                  className="h-24 w-full resize-none bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                />
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
                    >
                      <SmilePlus size={18} />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
                    >
                      <Paperclip size={18} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:from-indigo-400 hover:to-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!draft.trim()}
                  >
                    Send
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </section>
          <aside className="hidden w-72 flex-col border-l border-white/5 bg-[#070d1a]/80 backdrop-blur xl:flex">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Channel Atlas
              </p>
              <button
                type="button"
                className="rounded-lg border border-white/5 bg-[#0b1324] p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-300"
              >
                <Search size={16} />
              </button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
              <div className="space-y-2 rounded-2xl border border-white/5 bg-[#0b1324] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Channel Brief
                </p>
                <p className="text-sm text-slate-200">
                  {currentChannel.description ?? "Drop thoughts, share files, and iterate together."}
                </p>
                <div className="flex items-center gap-2 pt-3 text-[11px] text-slate-500">
                  <span className="rounded-lg border border-indigo-500/30 px-2 py-1 text-indigo-200">
                    #{currentChannel.name}
                  </span>
                  <span className="rounded-lg border border-white/10 px-2 py-1 text-slate-400">
                    Text channel
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Crew
                </p>
                <div className="mt-3 space-y-2">
                  {presenceSortOrder.map((status) => {
                    const members = sortedMembers.filter(
                      (member) => member.status === status,
                    );
                    if (!members.length) return null;
                    return (
                      <div key={status} className="space-y-1.5">
                        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
                          {presenceLabel[status]} — {members.length}
                        </p>
                        {members.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition hover:border-white/5 hover:bg-[#0d1526]"
                          >
                            <div
                              className={classNames(
                                "relative flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white",
                                statusRing[member.status],
                              )}
                              style={{ background: member.avatarColor }}
                            >
                              {member.name
                                .split(" ")
                                .map((part) => part[0])
                                .join("")}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-slate-100">
                                {member.name}
                              </p>
                              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                                {member.role}
                              </p>
                            </div>
                            <span
                              className={classNames(
                                "rounded-full px-2 py-1 text-[10px] uppercase tracking-[0.3em]",
                                statusChip(member.status),
                              )}
                            >
                              {presenceLabel[member.status]}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
