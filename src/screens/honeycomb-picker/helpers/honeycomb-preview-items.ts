import { Activity, Bell, Camera, Cloud, Compass, Flame, Heart, Home, Mail,
  MapPin, Mic, Moon, Music, Phone, Settings, Star, Sun, Timer, Zap } from 'lucide-react-native';

const icons = [Heart, Music, Activity, Phone, Mail, Camera, Sun, Moon, Bell, Compass,
  MapPin, Flame, Timer, Star, Home, Cloud, Mic, Zap, Settings];
const labels = ['Health', 'Music', 'Activity', 'Phone', 'Mail', 'Camera', 'Weather', 'Sleep',
  'Reminders', 'Compass', 'Maps', 'Fitness', 'Timer', 'Favorites', 'Home', 'Cloud', 'Recorder', 'Energy', 'Settings'];
const colors = ['#f43f5e', '#a855f7', '#22c55e', '#0ea5e9', '#f97316'];

export const honeycombPreviewItems = icons.map((Icon, index) => ({
  id: `app-${index}`,
  label: labels[index],
  Icon,
  color: colors[index % colors.length],
  disabled: index === 15,
}));
