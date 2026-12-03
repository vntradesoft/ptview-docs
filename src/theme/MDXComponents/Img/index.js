import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';

const SCREENSHOT_Direct_REGEX = /(?:^|\/)img\/screenshots\/([a-z0-9-]+)\.(png|gif)$/i;
const SCREENSHOT_HASHED_REGEX = /(?:^|\/)assets\/images\/([a-z0-9-]+)-[0-9a-f]{32}\.(png|gif)$/i;

function extractScreenshotAsset(src) {
  if (typeof src !== 'string' || !src) {
    return null;
  }
  const directMatch = src.match(SCREENSHOT_Direct_REGEX);
  if (directMatch) {
    return { name: directMatch[1], ext: directMatch[2].toLowerCase() };
  }
  const hashedMatch = src.match(SCREENSHOT_HASHED_REGEX);
  if (hashedMatch) {
    return { name: hashedMatch[1], ext: hashedMatch[2].toLowerCase() };
  }
  return null;
}

export default function MDXImg(props) {
  const asset = extractScreenshotAsset(props.src);
  const lightUrl = useBaseUrl(
    asset ? `/img/screenshots/light/${asset.name}.${asset.ext}` : '/'
  );
  const darkUrl = useBaseUrl(
    asset ? `/img/screenshots/dark/${asset.name}.${asset.ext}` : '/'
  );

  if (asset) {
    const { src, ...restProps } = props;
    return (
      <ThemedImage
        decoding="async"
        loading="lazy"
        {...restProps}
        className={clsx(
          props.className,
          'ptv-themed-screenshot',
          asset.ext === 'gif' && 'ptv-themed-gif'
        )}
        sources={{
          light: lightUrl,
          dark: darkUrl,
        }}
      />
    );
  }

  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img
      decoding="async"
      loading="lazy"
      {...props}
      className={clsx(props.className)}
    />
  );
}
