import { Image, type ImageSourcePropType } from 'react-native';

const illustrations: Record<string, ImageSourcePropType> = {
  mukam: require('../../assets/images/mukam-dham.jpg'),
  samrathal: require('../../assets/images/marwar-dunes.jpg'),
  marwar: require('../../assets/images/marwar-dunes.jpg'),
  pipasar: require('../../assets/images/pipasar-dham.jpg'),
  jambholav: require('../../assets/images/jambholav-dham.jpg'),
  khejarli: require('../../assets/images/khejarli-dham.jpg'),
  janglu: require('../../assets/images/janglu-dham.jpg'),
};

const detailIllustrations: Record<string, ImageSourcePropType> = {
  mukam: require('../../assets/images/mukam-detail.png'),
};

export function DhamIllustration({ id, height, detail = false }: { id: string; height: number; detail?: boolean }) {
  return (
    <Image
      source={(detail && detailIllustrations[id]) || illustrations[id] || illustrations.marwar}
      resizeMode="cover"
      accessibilityLabel="प्रतीकात्मक स्थल चित्र"
      style={{ width: '100%', height }}
    />
  );
}
