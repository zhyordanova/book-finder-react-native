import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { BookPlaceholder, LoadingState } from '../../../components';
import { LoadingStateSize } from '../../../constants';
import { colors, radii } from '../../../theme';

interface Props {
  uri?: string;
  width?: number;
  height?: number;
}

type CoverStatus = 'empty' | 'loading' | 'loaded' | 'error';

interface RemoteCoverProps {
  uri: string;
  coverSize: {
    width: number;
    height: number;
    borderRadius: number;
  };
}

function RemoteCover({ uri, coverSize }: RemoteCoverProps) {
  const [status, setStatus] = useState<Exclude<CoverStatus, 'empty'>>(
    'loading',
  );

  if (status === 'error') {
    return (
      <View style={[styles.cover, coverSize, styles.placeholder]}>
        <BookPlaceholder />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.cover,
        coverSize,
        styles.placeholder,
      ]}
    >
      {status === 'loading' && (
        <LoadingState size={LoadingStateSize.Small} overlay />
      )}
      <Image
        source={{ uri }}
        style={[
          styles.cover,
          coverSize,
          status === 'loading' && styles.loadingImage,
        ]}
        resizeMode="cover"
        onLoadStart={() => setStatus('loading')}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </View>
  );
}

export function BookCover({ uri, width = 60, height = 90 }: Props) {
  const coverSize = { width, height, borderRadius: radii.md };

  if (!uri) {
    return (
      <View style={[styles.cover, coverSize, styles.placeholder]}>
        <BookPlaceholder />
      </View>
    );
  }

  return <RemoteCover key={uri} uri={uri} coverSize={coverSize} />;
}

const styles = StyleSheet.create({
  cover: {
    flexShrink: 0,
  },
  placeholder: {
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingImage: {
    opacity: 0,
  },
});
