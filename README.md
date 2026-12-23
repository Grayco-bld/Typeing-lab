# Typing Lab

**A browser-based typing practice project for learners, students, and developers.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://typeing-lab.vercel.app)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Contributions](https://img.shields.io/badge/Contributions-Welcome-brightgreen)](https://github.com/Grayco-bld/Typeing-lab/issues)

[Try Typing Lab](https://typeing-lab.vercel.app) | [Report a bug](https://github.com/Grayco-bld/Typeing-lab/issues) | [Contribute](#contributing)

## About

Typing Lab is an independently maintained, early-stage web application focused on typing practice. Its goal is to make keyboard proficiency easier to develop through an accessible browser-based experience and a codebase that learners can explore and improve.

The project began as a personal tool and is being developed with the aim of becoming a useful community resource. Feedback, bug reports, and contributions are welcome.

## Mission

- Reduce barriers to practicing typing and developing digital literacy.
- Support students, beginner programmers, and everyday computer users.
- Encourage practical learning through frontend development and collaboration.
- Build a maintainable, accessible application that can evolve with community feedback.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React 19 | User interface |
| TypeScript | Typed application development |
| Vite | Development server and production builds |
| Tailwind CSS | Styling |
| Motion | Interface animations |
| Lucide React | Icons |
| Google Gen AI SDK | AI integration dependency |
| Vercel | Hosted demo |

## Getting started

### Prerequisites

- Node.js 22 recommended
- npm
- Git
- A Gemini API key if required by the application's AI functionality

### Installation

```bash
git clone https://github.com/Grayco-bld/Typeing-lab.git
cd Typeing-lab
npm ci
```

Review `.env.example` and create a local `.env.local` file if needed:

```env
GEMINI_API_KEY=your_api_key_here
```

Never commit real API keys. Before deploying, ensure secret keys are not embedded in browser bundles; use a server-side integration for private credentials.

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Development commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run TypeScript type checking |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build |

## Repository structure

```text
Typeing-lab/
├── src/              # Application source code
├── .env.example      # Environment configuration example
├── index.html        # HTML entry point
├── package.json      # Dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── vite.config.ts    # Vite configuration
└── README.md         # Project documentation
```

## Development roadmap

The following are proposed development goals, not claims of completed features:

- [ ] Review typing speed and accuracy calculations and add automated tests.
- [ ] Expand practice exercises and difficulty levels.
- [ ] Introduce programming-oriented typing exercises.
- [ ] Explore multilingual practice, including English and Urdu.
- [ ] Improve keyboard navigation, contrast, and responsive layouts.
- [ ] Add progress tracking with privacy-conscious storage.
- [ ] Review AI integration and credential security.
- [ ] Establish continuous integration for builds and type checks.
- [ ] Publish contributor documentation and a clear project license.
- [ ] Collect feedback from real learners and contributors.

## Contributing

Contributions of all experience levels are welcome. You do not need to be an expert to help.

Potential contributions include documentation, accessibility improvements, bug fixes, tests, translations, practice content, and interface improvements.

1. Open an issue to discuss your proposed change.
2. Fork the repository after confirming its licensing terms.
3. Create a branch: `git checkout -b feature/your-change`.
4. Implement and test your changes.
5. Run `npm run lint` and `npm run build`.
6. Commit your changes and push your branch.
7. Open a pull request explaining the change and how it was tested.

Please keep changes focused, communicate respectfully, and avoid committing credentials or personal information.

## Bug reports and feature requests

Use [GitHub Issues](https://github.com/Grayco-bld/Typeing-lab/issues) to report problems or suggest improvements. For bugs, include reproduction steps, expected and actual behavior, and browser or operating system details. Remove sensitive information from screenshots and logs.

## Security and privacy

Do not publish credentials or sensitive vulnerability details in public issues. Contact the maintainer privately where possible. The project aims to minimize unnecessary data collection; its data handling and AI integrations require further review before any formal privacy guarantees can be made.

## Project status and sustainability

Typing Lab is currently an early-stage, independently maintained project. The long-term objective is to grow through genuine user feedback, transparent development, community contributions, and incremental improvements to reliability and documentation.

## License

A formal project license has not yet been published. Public visibility alone does not grant open-source reuse or redistribution rights. A suitable open-source license will be considered after reviewing ownership and third-party dependencies.

## Maintainer

Maintained by [Grayco-bld](https://github.com/Grayco-bld).

## Acknowledgments

Thanks to the maintainers of React, TypeScript, Vite, Tailwind CSS, and the other dependencies that make this project possible.

If Typing Lab is useful to you, consider sharing feedback, reporting an issue, or contributing an improvement.
