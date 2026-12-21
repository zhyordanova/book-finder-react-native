import { Image } from 'react-native';

const BOOK_PLACEHOLDER_IMAGE = require('../../assets/book.png');

interface BookPlaceholderProps {
  size?: number;
}

export function BookPlaceholder({ size = 32 }: BookPlaceholderProps) {
  return (
    <Image
      source={BOOK_PLACEHOLDER_IMAGE}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
