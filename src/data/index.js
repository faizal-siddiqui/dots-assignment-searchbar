import {
  Image as ImageIcon,
  Video as VideoIcon,
  Folder as FolderIcon,
  Paperclip,
  User,
  MessageCircle,
  List,
} from "lucide-react";

// Add tabs here to add more tabs to the navigation in futire

export const TABS_TYPES = {
  ALL: "all",
  FILES: "files",
  PEOPLE: "people",
  CHATS: "chats",
  LISTS: "lists",
};

export const TABS = [
  { id: TABS_TYPES.ALL, label: "All", enabled: true, count: 0 },
  {
    id: TABS_TYPES.FILES,
    label: "Files",
    enabled: true,
    icon: Paperclip,
    count: 0,
  },
  {
    id: TABS_TYPES.PEOPLE,
    label: "People",
    enabled: true,
    icon: User,
    count: 0,
  },
  {
    id: TABS_TYPES.CHATS,
    label: "Chats",
    enabled: true,
    icon: MessageCircle,
    count: 0,
  },
  {
    id: TABS_TYPES.LISTS,
    label: "Lists",
    enabled: false,
    icon: List,
    count: 0,
  },
];

export const LIST_DATA = [
  {
    type: TABS_TYPES.PEOPLE,
    name: "Caroline Dribsson",
    details: "Unactivated",
    status: "unactivated",
    avatar:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=80&dpr=2&q=80",
    link: "/people/caroline-dribsson",
  },
  {
    type: TABS_TYPES.PEOPLE,
    name: "Adam Cadribean",
    details: "Active 1w ago",
    status: "active",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&dpr=2&q=80",
    link: "/people/adam-cadribean",
  },
  {
    type: TABS_TYPES.FILES,
    fileType: "image",
    name: "final_dribbble_presentation.jpg",
    details: "in Presentations • Edited 1w ago",
    icon: ImageIcon,
    link: "/files/final-dribbble-presentation.jpg",
  },
  {
    type: TABS_TYPES.PEOPLE,
    name: "Margareth Cendribgssen",
    details: "Active 1w ago",
    status: "active",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&dpr=2&q=80",
    link: "/people/margareth-cendribgssen",
  },
  {
    type: TABS_TYPES.FILES,
    fileType: "video",
    name: "dribbble_animation.avi",
    details: "in Videos • Added 1y ago",
    icon: VideoIcon,
    link: "/files/dribbble-animation.avi",
  },
  {
    type: TABS_TYPES.FILES,
    fileType: "folder",
    name: "Dribbble Folder",
    details: "in Projects • Edited 2m ago",
    icon: FolderIcon,
    link: "/files/dribbble-folder",
  },
  {
    type: TABS_TYPES.PEOPLE,
    name: "Caroline Dribsson",
    details: "Unactivated",
    status: "unactivated",
    avatar:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=80&dpr=2&q=80",
    link: "/people/caroline-dribsson-2",
  },
  {
    type: TABS_TYPES.PEOPLE,
    name: "Adam Cadribean",
    details: "Active 1w ago",
    status: "active",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&dpr=2&q=80",
    link: "/people/adam-cadribean-2",
  },
  {
    type: TABS_TYPES.CHATS,
    name: "Design Team Chat",
    details: "Last message: Let’s finalize the deck • 2h ago",
    icon: MessageCircle,
    link: "/chats/design-team",
  },
  {
    type: TABS_TYPES.CHATS,
    name: "Frontend Standup",
    details: "Last message: PR #42 merged • 1d ago",
    icon: MessageCircle,
    link: "/chats/frontend-standup",
  },
  {
    type: TABS_TYPES.LISTS,
    name: "Product Roadmap",
    details: "5 items • Updated 3d ago",
    icon: List,
    link: "/lists/product-roadmap",
  },
  {
    type: TABS_TYPES.LISTS,
    name: "Bug Tracker",
    details: "12 items • Updated 1h ago",
    icon: List,
    link: "/lists/bug-tracker",
  },
];
