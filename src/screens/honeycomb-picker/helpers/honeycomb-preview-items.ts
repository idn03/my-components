import { Activity, Bell, Calendar, Camera, Cloud, Compass, Flame, Heart, Home, Mail,
  MapPin, Mic, Moon, Music, Phone, Settings, Star, Sun, Timer, Zap } from 'lucide-react-native';

const icons = [Heart, Music, Activity, Phone, Mail, Camera, Sun, Moon, Bell, Compass,
  MapPin, Flame, Timer, Star, Home, Cloud, Mic, Zap, Settings, Calendar];
const labels = ['Health', 'Music', 'Activity', 'Phone', 'Mail', 'Camera', 'Weather', 'Sleep',
  'Reminders', 'Compass', 'Maps', 'Fitness', 'Timer', 'Favorites', 'Home', 'Cloud', 'Recorder', 'Energy', 'Settings', 'Calendar'];

export const honeycombPreviewItems = icons.map((Icon, index) => ({
  id: `app-${index}`,
  label: labels[index],
  Icon,
  disabled: index === 15,
}));
