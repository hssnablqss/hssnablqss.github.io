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
            img: 'assets/images/project-5.png',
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
            img: 'assets/images/project-6.png',
            screenshots: [
                'assets/images/project-6-1.png',
                'assets/images/project-6-2.png',
                'assets/images/project-6-3.png',
                'assets/images/project-6-4.png'
            ],
            previewUrl: '',
            video: ''
        },

        // {
        //     name: 'Cafe Triple E',
        //     letter: 'CTE',
        //     category: 'Systems',
        //     desc: 'A cafe management system designed to organize business operations and records through a structured digital interface. The project demonstrates practical system development and database management.',
        //     tags: ['System Development', 'Database'],
        //     img: 'assets/images/project-7.png',
        //     screenshots: [],
        //     previewUrl: '',
        //     video: ''
        // },

        // {
        //     name: 'Cafe Lestari',
        //     letter: 'CL',
        //     category: 'Systems',
        //     desc: 'A cafe-focused application designed to organize operational information and support more efficient record management through a structured database system.',
        //     tags: ['System Development', 'Database'],
        //     img: 'assets/images/project-8.png',
        //     screenshots: [],
        //     previewUrl: '',
        //     video: ''
        // },

        {
            name: 'PoeticSystem',
            letter: 'PS',
            category: 'Web',
            desc: 'An online poetry platform that allows users to discover, search, read and bookmark literary works. The system combines creative content with digital library features and a user-friendly reading interface to encourage appreciation of poetry.',
            tags: ['Web Development', 'System Development'],
            img: 'assets/images/project-9.png',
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

    ['Python', 'Programming', 'Py', null,
        'python/python-original.svg'],

    ['C++', 'Programming', 'C++', null,
        'cplusplus/cplusplus-original.svg'],

    ['JavaScript', 'Programming', 'JS', null,
        'javascript/javascript-original.svg'],

    ['Java', 'Programming', 'Java', null,
        'java/java-original.svg'],

    // WEB DEVELOPMENT

    ['HTML', 'Web Development', 'HTML', null,
        'html5/html5-original.svg'],

    ['CSS', 'Web Development', 'CSS', null,
        'css3/css3-original.svg'],

    ['MySQL', 'Databases', 'SQL', null,
        'mysql/mysql-original.svg'],

    ['Laravel', 'Web Development', 'L', null,
        'laravel/laravel-original.svg'],

    ['React.js', 'Web Development', 'React', null,
        'react/react-original.svg'],

    ['Ant Design', 'Web Development', 'Ant', null,
        'antdesign/antdesign-original.svg'],

    ['Filament', 'Web Development', 'FL'],

    // DATA ANALYTICS

    ['Data Analysis', 'Data Analytics', 'DA'],

    ['Data Cleaning', 'Data Analytics', 'DC'],

    ['Data Visualization', 'Data Analytics', 'DV'],

    ['Pandas', 'Data Analytics', 'PD', null,
        'pandas/pandas-original.svg'],

    ['NumPy', 'Data Analytics', 'NP', null,
        'numpy/numpy-original.svg'],

    // MACHINE LEARNING

    ['Machine Learning', 'Machine Learning', 'ML'],

    ['Regression', 'Machine Learning', 'RG'],

    ['Classification', 'Machine Learning', 'CL'],

    ['Scikit-learn', 'Machine Learning', 'SK', null,
        'scikitlearn/scikitlearn-original.svg'],

    ['WEKA', 'Machine Learning', 'WK'],

    ['RapidMiner', 'Machine Learning', 'RM'],

    // DATABASES

    ['Oracle Database', 'Databases', 'OR', null,
        'oracle/oracle-original.svg'],

    ['MongoDB', 'Databases', 'MDB', null,
        'mongodb/mongodb-original.svg'],

    // DEVELOPMENT TOOLS

    ['Streamlit', 'Development Tools', 'ST', null,
        'streamlit/streamlit-original.svg'],

    ['Jupyter Notebook', 'Development Tools', 'JN', null,
        'jupyter/jupyter-original.svg'],

    ['Visual Studio Code', 'Development Tools', 'VS', null,
        'vscode/vscode-original.svg'],

    ['Git', 'Development Tools', 'Git', null,
        'git/git-original.svg'],

    ['GitHub', 'Development Tools', 'GH', null,
        'github/github-original.svg'],

    ['BlueJ', 'Development Tools', 'BJ'],

    ['XAMPP', 'Development Tools', 'XA'],

    // TESTING & SYSTEMS

    ['OWASP ZAP', 'Testing & Systems', 'ZAP'],

    ['Software Testing', 'Testing & Systems', 'QA'],

    ['MPI', 'Testing & Systems', 'MPI']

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