// Portfolio data configuration
// All asset paths are relative to index.html.

window.PORTFOLIO_DATA = {

    // ================= PROFILE =================

    profilePhoto: "assets/images/DPicture.png",
    resumePath: "assets/documents/resume.pdf",
    githubUrl: "https://github.com/hssnablqss",
    linkedInUrl: "https://www.linkedin.com/in/husna-balqis-b57377309/",


    // ================= PROJECTS =================

    projects: [

        {
            name: 'NutriPredict',
            letter: 'NP',
            category: 'Machine Learning',
            desc: 'A machine learning-based dietary recommendation system that uses Random Forest to estimate individual daily energy requirements and recommend suitable meals. The application integrates data preprocessing, predictive modelling, meal planning and an interactive Streamlit interface.',
            tags: ['Python', 'Random Forest', 'Streamlit', 'Scikit-learn'],
            img: 'assets/images/project-1.png',
            screenshots: [
                'assets/images/project-1-1.png',
                'assets/images/project-1-2.png',
                'assets/images/project-1-3.png'
            ],
            mobileScreenshot: 'assets/images/project-1-mobile.png',
            previewUrl: '',
            video: ''
        },

        {
            name: 'Pantun Zone',
            letter: 'PZ',
            category: 'Web',
            desc: 'An interactive educational web application designed to promote traditional Malay poetry through gamification. Users can complete missing verses, rearrange pantun lines and create original pantun through engaging learning activities.',
            tags: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
            img: 'assets/images/project-2.png',
            screenshots: [
                'assets/images/project-2-1.png',
                'assets/images/project-2-2.png',
                'assets/images/project-2-3.png',
                'assets/images/project-2-4.png'
            ],
            previewUrl: '',
            video: ''
        },

        {
            name: 'Distributed Data Analytics',
            letter: 'MPI',
            category: 'Systems',
            desc: 'A distributed computing project implementing sequential and parallel data analytics using C++ and Message Passing Interface (MPI). Processing tasks are distributed across four networked computers to compare execution time and evaluate parallel computing performance.',
            tags: ['C++', 'MPI', 'Data Analytics'],
            img: 'assets/images/project-3.png',
            screenshots: [],
            previewUrl: '',
            video: ''
        },

        {
            name: 'OWASP Juice Shop Testing',
            letter: 'ZAP',
            category: 'Security',
            desc: 'A web application security assessment conducted on OWASP Juice Shop using OWASP ZAP. The project focuses on vulnerability detection, automated security scanning, risk classification and analysis of findings within a controlled testing environment.',
            tags: ['OWASP ZAP', 'Software Testing', 'Security'],
            img: 'assets/images/project-4.png',
            screenshots: [],
            previewUrl: '',
            video: ''
        },

        {
            name: 'E-Commerce System',
            letter: 'EC',
            category: 'Web',
            desc: 'An e-commerce web application featuring customer and administrator modules. Customers can browse products and manage their shopping cart, while administrators manage product information through a centralized system.',
            tags: ['Web Development', 'Database', 'System Development'],
            img: 'assets/images/Project-5.png',
            screenshots: [
                'assets/images/project-5-1.png',
                'assets/images/project-5-2.png',
                'assets/images/project-5-3.png',
                'assets/images/project-5-4.png',
                'assets/images/project-5-5.png'
            ],
            previewUrl: '',
            video: ''
        },

        {
            name: 'UiTM KT Chatbot',
            letter: 'KT',
            category: 'Chatbot',
            desc: 'An interactive academic assistant developed for UiTM Kuala Terengganu students. The chatbot provides convenient access to academic information, course details, study plans and frequently asked questions through a conversational interface.',
            tags: ['Chatbot', 'Application Development'],
            img: 'assets/images/Project-6.png',
            screenshots: [
                'assets/images/project-6-1.png',
                'assets/images/project-6-2.png',
                'assets/images/project-6-3.png',
                'assets/images/project-6-4.png'
            ],
            previewUrl: '',
            video: ''
        },

        {
            name: 'PoeticSystem',
            letter: 'PS',
            category: 'Web',
            desc: 'An online poetry platform that allows users to discover, search, read and bookmark literary works. The system combines creative content with digital library features and a user-friendly reading interface to encourage appreciation of poetry.',
            tags: ['Web Development', 'System Development'],
            img: 'assets/images/Project-9.png',
            screenshots: [
                'assets/images/project-9-1.png',
                'assets/images/project-9-2.png',
                'assets/images/project-9-3.png',
                'assets/images/project-9-4.png'
            ],
            previewUrl: '',
            video: ''
        },

        {
            name: 'Cleano',
            letter: 'CLN',
            category: 'Innovation',
            desc: 'A smart portable laundry product concept combining a physical prototype with a companion application interface. The innovation explores compact product design, wash programme selection and cycle monitoring to provide a more convenient laundry experience.',
            tags: ['Innovation', 'Product Development'],
            img: 'assets/images/project-10.png',
            screenshots: [],
            previewUrl: '',
            video: ''
        }

    ],


    // ================= SKILLS =================

skills: [

    // PROGRAMMING
    ['Python', 'Programming', '', null, ''],
    ['C++', 'Programming', '', null, ''],
    ['JavaScript', 'Programming', '', null, ''],
    ['Java', 'Programming', '', null, ''],

    // WEB DEVELOPMENT
    ['HTML', 'Web Development', '', null, ''],
    ['CSS', 'Web Development', '', null, ''],
    ['Laravel', 'Web Development', '', null, ''],
    ['React.js', 'Web Development', '', null, ''],
    ['Ant Design', 'Web Development', '', null, ''],
    ['Filament', 'Web Development', '', null, ''],

    // DATABASES
    ['MySQL', 'Databases', '', null, ''],
    ['Oracle Database', 'Databases', '', null, ''],
    ['MongoDB', 'Databases', '', null, ''],

    // DATA ANALYTICS
    ['Data Analysis', 'Data Analytics', '', null, ''],
    ['Data Cleaning', 'Data Analytics', '', null, ''],
    ['Data Visualization', 'Data Analytics', '', null, ''],
    ['Pandas', 'Data Analytics', '', null, ''],
    ['NumPy', 'Data Analytics', '', null, ''],

    // MACHINE LEARNING
    ['Machine Learning', 'Machine Learning', '', null, ''],
    ['Regression', 'Machine Learning', '', null, ''],
    ['Classification', 'Machine Learning', '', null, ''],
    ['Scikit-learn', 'Machine Learning', '', null, ''],
    ['WEKA', 'Machine Learning', '', null, ''],
    ['RapidMiner', 'Machine Learning', '', null, ''],

    // DEVELOPMENT TOOLS
    ['Streamlit', 'Development Tools', '', null, ''],
    ['Jupyter Notebook', 'Development Tools', '', null, ''],
    ['Visual Studio Code', 'Development Tools', '', null, ''],
    ['Git', 'Development Tools', '', null, ''],
    ['GitHub', 'Development Tools', '', null, ''],
    ['BlueJ', 'Development Tools', '', null, ''],
    ['XAMPP', 'Development Tools', '', null, ''],

    // TESTING & SYSTEMS
    ['OWASP ZAP', 'Testing & Systems', '', null, ''],
    ['Software Testing', 'Testing & Systems', '', null, ''],
    ['MPI', 'Testing & Systems', '', null, '']

],
    // ================= PROJECT CASE STUDIES =================

    caseStudies: {

        NP: {
            problem: 'Different individuals have different daily energy requirements, making personalized meal planning challenging.',
            contribution: 'Developed a Random Forest prediction model, integrated meal recommendations and designed the application interface.',
            learning: 'Machine learning, feature engineering, data preprocessing, model evaluation and application development.'
        },

        PZ: {
            problem: 'Traditional Malay poetry can be made more engaging through interactive learning activities.',
            contribution: 'Worked on interface redesign and usability improvements while preserving the existing game logic.',
            learning: 'UI/UX design, web development and interactive educational applications.'
        },

        MPI: {
            problem: 'Large data-processing tasks can benefit from distributed and parallel computing.',
            contribution: 'Participated in a group project comparing sequential and MPI-based parallel data processing across multiple computers.',
            learning: 'Parallel computing, MPI communication, network configuration and performance comparison.'
        },

        ZAP: {
            problem: 'Web applications may contain security vulnerabilities that require systematic testing.',
            contribution: 'Used OWASP ZAP to examine vulnerability alerts, document findings and analyse their implications.',
            learning: 'Web application security, vulnerability assessment and software testing.'
        }

    },


    // ================= CERTIFICATES =================

    certificates: [

        {
            title: 'Artificial Intelligence Fundamentals',
            issuer: 'IBM Skillsbuild',
            description: 'the basic concepts of artificial intelligence and how it can be used to solve problems and improve daily life.',
            image: 'assets/certificates/certificate-1.png',
        },

        {
            title: 'Fundamentals of Sustainability and Technology',
            issuer: 'IBM Skillsbuild',
            description: 'Learned about sustainability and how technology can help protect the environment and support a better future.',
            image: 'assets/certificates/certificate-2.png',
        }

    ],


    // ================= GALLERY =================

    gallery: [

        {
            img: 'assets/images/gallery-1.jpg',
            type: 'Photo',
            label: 'Diploma internship team'
        },

        {
            img: 'assets/images/gallery-2.jpg',
            type: 'Certificate',
            label: 'Internship certificate'
        },

        {
            img: 'assets/images/gallery-3.jpg',
            type: 'Photo',
            label: 'Internship experience'
        },

        {
            img: 'assets/images/gallery-4.jpg',
            type: 'Certificate',
            label: 'Course or award certificate'
        }

    ]

};
