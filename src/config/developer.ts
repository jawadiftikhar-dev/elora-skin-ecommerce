/**
 * Developer / hire configuration for the downloadable template.
 * Replace or extend these values when the template is forked.
 */
export const developer = {
  name: 'Jawad Iftikhar',
  portfolio: 'https://www.jawadiftikhar.com',
  contact: 'https://www.jawadiftikhar.com#contact',
  projectIndex: 'https://www.jawadiftikhar.com/projects',
  email: 'hello@jawadiftikhar.com',
  whatsapp: 'https://wa.me/923076987496',
  whatsappDisplay: '+92 307 6987496',
  githubUser: 'jawadiftikhar-dev',
} as const;

export const templateConfig = {
  name: 'Glowvia Skin eCommerce Template',
  repoName: 'glowvia-skincare-template',
  repoUrl: `https://github.com/${developer.githubUser}/glowvia-skincare-template`,
  liveUrl: 'https://glowvia.jawadiftikhar.com',
  downloadUrl: `https://github.com/${developer.githubUser}/glowvia-skincare-template/archive/refs/heads/main.zip`,
  license: 'MIT',
  licenseUrl: 'https://opensource.org/licenses/MIT',
  installCommands: `git clone https://github.com/${developer.githubUser}/glowvia-skincare-template.git
cd glowvia-skincare-template
npm install
npm run dev`,
} as const;
