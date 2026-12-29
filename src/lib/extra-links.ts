// Only labels belong in the client menus. Articles stay on the server.
export const extraLinks = {
  'image-compressor': [
    '15 KB Photo Size', 'Resize Image to 20KB', '30 KB Photo Size', '40 KB Photo Size',
    'Image Resizer 50KB', 'Compress Image to 100KB', '150KB Photo Size',
    'Resize Image to 200KB', '300KB Photo Size', '500 KB Photo Size',
    '2 MB Photo Size', 'TNPSC Photo Compressor',
  ],
  'image-resizer': [
    'Signature Size', 'GDS Signature Size Converter', 'SSC Signature Size',
    'UPPSC Photo and Signature Size', 'Instagram Post Size in Pixels',
  ],
  'image-cropper': [
    'Create Passport Size Photo', 'Passport Size Photo Dimensions in CM', 'Singapore Visa Photo Size',
  ],
  'image-dimensions-checker': ['Standard Photo Sizes', '4 6 Photo Size', 'DPI Calculator'],
} as const;

export type ParentTool = keyof typeof extraLinks;
export type ExtraTitle = (typeof extraLinks)[ParentTool][number];
export function extraSlug(title: ExtraTitle) {
  return title.toLowerCase().replace(/ /g, '-');
}

// Page titles generate permanent paths. Compact menu labels are independent.
export const extraLabels: Record<ExtraTitle, string> = {
  '15 KB Photo Size': '15 KB',
  'Resize Image to 20KB': '20 KB',
  '30 KB Photo Size': '30 KB',
  '40 KB Photo Size': '40 KB',
  'Image Resizer 50KB': '50 KB',
  'Compress Image to 100KB': '100 KB',
  '150KB Photo Size': '150 KB',
  'Resize Image to 200KB': '200 KB',
  '300KB Photo Size': '300 KB',
  '500 KB Photo Size': '500 KB',
  '2 MB Photo Size': '2 MB',
  'TNPSC Photo Compressor': 'TNPSC',
  'Signature Size': 'Signature',
  'GDS Signature Size Converter': 'GDS signature',
  'SSC Signature Size': 'SSC signature',
  'UPPSC Photo and Signature Size': 'UPPSC',
  'Instagram Post Size in Pixels': 'Instagram post',
  'Create Passport Size Photo': 'Passport photo',
  'Passport Size Photo Dimensions in CM': 'Passport (cm)',
  'Singapore Visa Photo Size': 'Singapore visa',
  'Standard Photo Sizes': 'Print sizes',
  '4 6 Photo Size': '4 × 6 print',
  'DPI Calculator': 'DPI calculator',
};
