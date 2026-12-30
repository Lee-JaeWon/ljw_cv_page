// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/ljw_cv_page/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ljw_cv_page/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ljw_cv_page/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ljw_cv_page/cv/";
          },
        },{id: "news-one-paper-accepted-to-icra-2025",
          title: 'One paper accepted to ICRA 2025.',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-cvpr-2026",
          title: 'One paper accepted to CVPR 2026.',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-eccv-2026",
          title: 'One paper accepted to ECCV 2026.',
          description: "",
          section: "News",},{id: "news-received-the-bk21-outstanding-research-report-award-grand-prize-from-yonsei-university",
          title: 'Received the BK21 Outstanding Research Report Award (Grand Prize) from Yonsei University.',
          description: "",
          section: "News",},{id: "projects-development-of-cooperate-mapping-environment-recognition-and-autonomous-driving-technology-for-multi-mobile-robots-operating-in-large-scale-indoor-workspace",
          title: 'Development of Cooperate Mapping, Environment Recognition and Autonomous Driving Technology for Multi Mobile...',
          description: "2023.04.01 - 2026.12.31 · MOTIE / KEIT funded project",
          section: "Projects",handler: () => {
              window.location.href = "/ljw_cv_page/projects/collaborative-multi-robot-navigation/";
            },},{id: "projects-development-of-multi-robot-gaussian-splatting-slam-and-3d-scene-graph-based-map-integration",
          title: 'Development of Multi-Robot Gaussian Splatting SLAM and 3D Scene Graph-Based Map Integration',
          description: "2026.07 - 2027.02 · Hyundai Motor funded project",
          section: "Projects",handler: () => {
              window.location.href = "/ljw_cv_page/projects/hyundai-multi-robot-gs-slam-scene-graph/";
            },},{id: "projects-physical-ai-sdf-specialized-foundation-model-for-autonomous-factory-operations",
          title: 'Physical AI SDF-Specialized Foundation Model for Autonomous Factory Operations',
          description: "2026.09 - 2030.12.31 · MSIT / NIPA funded project",
          section: "Projects",handler: () => {
              window.location.href = "/ljw_cv_page/projects/physical-ai-sdf-autonomous-factory/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Lee-JaeWon", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jaewon-lee-profile", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=y4_nryAAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
