import fs from 'fs';
import path from 'path';

export function tServer<T = string | string[]>(
  locale: string,
  key: string,
  params?: Record<string, string | number>,
): T | string {
  const [namespace, ...keyParts] = key.includes('.')
    ? key.split('.')
    : ['common', key];

  const projectRoot = process.cwd();

  let filePath = path.join(
    projectRoot,
    'packages',
    'locales',
    locale,
    `${namespace}.json`,
  );

  if (!fs.existsSync(filePath)) {
    const altPath = path.join(
      projectRoot,
      '..',
      '..',
      'packages',
      'locales',
      locale,
      `${namespace}.json`,
    );
    if (fs.existsSync(altPath)) {
      filePath = altPath;
    }
  }

  if (!fs.existsSync(filePath)) {
    const absolutePath = path.resolve(
      'h:',
      'Data',
      'Project',
      'temp-repo',
      'packages',
      'locales',
      locale,
      `${namespace}.json`,
    );
    if (fs.existsSync(absolutePath)) {
      filePath = absolutePath;
    }
  }

  if (!fs.existsSync(filePath)) {
    console.warn(`Locale file not found: ${filePath}`);
    console.log(
      'Available files in packages/locales:',
      fs.existsSync(path.join(projectRoot, 'packages', 'locales'))
        ? fs.readdirSync(path.join(projectRoot, 'packages', 'locales'), {
            recursive: true,
          })
        : 'packages/locales directory not found',
    );
    return key;
  }

  let fileData;
  try {
    fileData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    console.error(`Error parsing locale file: ${filePath}`, error);
    return key;
  }

  let value: any = fileData;
  for (const part of keyParts) {
    value = value?.[part];
    if (value === undefined) {
      console.warn(
        `Translation key not found: ${keyParts.join('.')} in ${namespace}`,
      );
      return key;
    }
  }

  if (Array.isArray(value)) {
    return value as T;
  }

  if (typeof value === 'string') {
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        value = value.replace(
          new RegExp(`{{${paramKey}}}`, 'g'),
          String(paramValue),
        );
      });
    }
    return value as T;
  }

  return key;
}
