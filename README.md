# Astha Patel's portfolio

A React, TypeScript, and Vite portfolio. Run `npm install` once, `npm run dev` for local development, and `npm run build` to check the production build.

## Replacing images and resumes

Put files in the folders below, then update the corresponding value in `src/data/assets.ts`. Paths passed to `publicAsset()` are relative to `public/`: omit `public/` and use the exact filename, capitalization, and extension. The helper includes Vite's base URL, so assets also work when the site is hosted in a subdirectory.

- **Homepage botanical artwork:** Put the image in `public/images/home/` and change `assets.botanicalArtwork`, for example `publicAsset('images/home/my-artwork.jpg')`. The main image and the fabric layer both use this value. The current image is legacy AI-generated artwork awaiting a supplied historical replacement.
- **About carousel portraits:** Put photos in `public/images/about/`. In `assets.portraits`, change each `src` to its path and update its `alt` description. The first item is shown first; reorder, add, or remove entries to change the carousel. Keep at least one entry.
- **Embedded/software resume:** Put the PDF in `public/resumes/` and change `assets.resumes.embeddedSoftware`, for example `publicAsset('resumes/embedded-software.pdf')`. This is the resume currently linked from the hero and Contact. The existing general resume remains there until you replace it.
- **Data/software engineering resume:** Put the PDF in `public/resumes/` and replace `assets.resumes.dataSoftwareEngineering` with `publicAsset('resumes/data-software.pdf')`. This setting is reserved for the second resume; it does not add a visible link by itself.
- **Project images:** Put photos or diagrams in `public/images/projects/` (subfolders are welcome). In `src/data/projects.ts`, find the project and update its `images` array. Each entry needs a `src` such as `` `${import.meta.env.BASE_URL}images/projects/project/photo.jpg` `` and a descriptive `alt`. Leave the array empty to show a neutral placeholder.

Use only supplied photographs or appropriately licensed historical artwork. Record the creator, source, license or permission, and any attribution requirements in `ARTWORK-SOURCES.md` when adding or replacing images. Do not use AI-generated imagery for new assets.

After changes, run `npm run build` and check the updated images and links locally. Replacing a file with another of the same name may require a browser refresh to clear its cache.

## Music player

Place an audio file you have permission to publish in `public/audio/`. In `src/data/music.ts`, set `title` and `artist`, and replace `audioSrc: undefined` with `audioSrc: publicAsset('audio/your-file.mp3')`, using the exact filename and extension. The player remains inactive until a path is supplied and never plays automatically. Optional artwork can be placed in `public/images/music/`; set `artworkSrc` to `publicAsset('images/music/your-cover.jpg')` and provide `artworkAlt` if the image conveys information. Leave `artworkSrc` undefined for no artwork.
