import { Pressable, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { AppText } from '@/src/shared/components';

interface ListItemProps {
  id: string;
  name: string;
  href: string;
  description: string;
}

export const ListItem: React.FC<ListItemProps> = ({ name, href, description }) => {
  const router = useRouter();

  return (
    <Pressable
      className="gap-2 ml-4"
      onPress={() => router.push(href as Href)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${name}`}
    >
      <AppText className="font-nunito-bold">{name}</AppText>
      <AppText>{description}</AppText>
    </Pressable>
  );
};
