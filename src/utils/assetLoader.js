import { allProjects } from '../data/projects';

export const loadProjectAssets = () => {
  return allProjects.map(project => ({
    id: project.id,
    title: project.name,
    location: project.location,
    category: project.category,
    trade: project.trade,
    featured: project.featured ?? false,
    seoDescription: project.seoDescription ?? '',
    blurb: project.blurb ?? '',
    // Optional overrides for the generated "About" copy on project pages
    // (see src/utils/projectCopy.js), for jobs where Canyon State's role was
    // more than one self-performed trade, e.g. general contractor.
    aboutLead: project.aboutLead ?? '',
    scope: project.scope ?? '',
    videos: project.videos ?? [],
    cover: project.src ?? null,
    // Optional CSS object-position for the featured hero crop, e.g. 'center top'.
    heroPosition: project.heroPosition ?? null,
    media: project.gallery
      ? project.gallery.map((item, i) => {
          // gallery items can be plain imports OR {src, caption} objects
          const src     = item?.src ?? item;
          const caption = item?.caption ?? '';
          return { type: 'image', src, caption, fileName: `${project.id}-${i+1}` };
        })
      : [{ type: 'image', src: project.src, caption: '', fileName: project.id }]
  }));
};
