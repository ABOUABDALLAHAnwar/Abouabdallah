
import React from 'react'
import './About.css'
import ScrollReveal from 'scrollreveal';

class About extends React.Component {
    refs = React.createRef();

    componentDidMount() {
        const config = {
            reset: false,
            distance: '60px',
            duration: 1000,
            delay: 100,
            origin: 'top',
            easing: 'ease-in',
        };
        ScrollReveal(config)
        ScrollReveal().reveal(this.refs.box1);
        ScrollReveal().reveal(this.refs.box2, {origin: 'bottom', delay: 150});
        ScrollReveal().reveal(this.refs.box3, {origin: 'right', delay: 150});
    }

    render() {
        return (
            <>
            <div className='row'>
                <div className='header-start column' ref="box1">
                    <h6><span className="section-title">Project highlights</span></h6>

                    <p>
                        Several AI Engineering & Data Science industrial and research projects :
                        <ul>
                            <li>RCNN for table extraction (Tablesens implementation).</li>
                            <li>Prediction of fuel and electricity consumption in farms (Gaia project).</li>
                            <li>Building a carbon simulator for consulting firms (Grace project).</li>
                            <li>Clustering for metabarcoding and tweets during my PhD, including the development of an R library.</li>
                            <li>Implementation of LLM-powered chatbots (JurIA):
                                <ul>
                                    <li>Prompt engineering for automated text extraction.</li>
                                    <li>Implementation of RAG pipelines.</li>
                                    <li>Development of multi-agent architectures.</li>
                                    <li>LLM fine-tuning using QLoRA and Unsloth.</li>
                                </ul>
                            </li>
                        </ul>
                    </p>

                    <p>
                        Python Backend Developer & Data Engineer:
                        <ul>
                            <li>Implementation of backend systems for multiple applications using FastAPI and MongoDB.</li>
                            <li>Development of ETL pipelines and REST APIs.</li>
                            <li>Development of data pipelines for Sanofi's SimplY software.</li>
                            <li>Design and implementation of NoSQL database architectures.</li>
                        </ul>
                    </p>

                    <p>
                        PhD in Applied Mathematics (specialties: graphical models, clustering, and tensor algebra), 2 publications + 10 conferences.
                        
                    </p>

                    <p>
                        Cloud Computing & Architecture:
                        <ul>
                            <li>
                                <a href="https://www.credly.com/badges/b204528e-c6b7-4f94-990d-e67e293d8ae4">
                                    AWS Solutions Architect Associate.
                                </a>
                            </li>
                            <li>
                                <a href="https://www.credly.com/badges/8d6a284b-f7fd-4745-9ad8-98905a4d44a6">
                                    AWS Machine Learning – Specialty.
                                </a>
                            </li>
                            <li>Development of cloud applications using AWS CloudFormation, S3, DynamoDB, Lambda, Kubernetes, Python and Docker.</li>
                            <li>Experience with cloud-based predictive finance projects and data processing pipelines.</li>
                        </ul>
                    </p>

                    <p>
                        <strong>Entrepreneurship – JadeVine AI:</strong>
                        <ul>
                            <li>Founder of an AI-MRV platform combining web and mobile applications, artificial intelligence and research.</li>
                            <li>
                                <a href="https://jadevineai.netlify.app/" target="_blank">
                                    Explore JadeVine AI.
                                </a>
                            </li>
                        </ul>
                    </p>
                </div>

                <div className='column image-column' ref="box2">
                    <img
                        src='/Abouabdallah/Images/maame.jpeg'
                        alt='Anwar Abouabdallah - Data Scientist and Python Developer'
                        title='Anwar Abouabdallah - Data Scientist and Python Developer in Bordeaux'
                    />
                </div>
            </div>

                <div className='row1' ref='about'>
                    <div className='column about-content' ref="box3">
                        <h6><span className="section-title">PRESENTATION :</span></h6>

                        <p><span className="text-large">
                            PhD graduate in Applied Mathematics and AI Engineer, combining a strong mathematical background with practical experience in Data Science, Artificial Intelligence, Cloud Computing and Software Engineering.
                        </span></p>

                        <p><span className="text-large">
                            I graduated as an engineer in Applied Mathematics from Polytech'Lyon in 2019, specializing in random processes and data science. I completed my final internship at INRAE Toulouse, working on stochastic block models and clustering methods.
                        </span></p>

                        <p><span className="text-large">
                            I subsequently completed a PhD in Applied Mathematics at the University of Bordeaux, in collaboration with INRAE and INRIA, in 2022. My research focused on graphical models, clustering and tensor algebra, with applications to biodiversity characterization. This work resulted in scientific publications and conference presentations.
                        </span></p>

                        <p><span className="text-large">
                            Since completing my PhD, I have held complementary positions as a Cloud Data Scientist, Data Scientist and AI Engineer. At Mangrove, I worked on AWS cloud architecture, data pipelines, document processing and predictive finance. At Expleo, I have contributed to industrial projects involving Machine Learning, Deep Learning, Generative AI, LLM-based applications, RAG architectures, multi-agent systems and Data Engineering.
                        </span></p>

                        <div className='column image-column' ref="box2">
                            <img src='/Abouabdallah/Images/premierpage.png' alt='Anwar Abouabdallah - Data Scientist and Python Developer' style={{ width: '50%', height: 'auto' }} />
                        </div>

                        <p><span className="text-large">
                            Alongside my professional activities, I founded JadeVine AI, a platform dedicated to AI-powered environmental monitoring and reporting (AI-MRV), combining web development, mobile applications and artificial intelligence.
                        </span></p>

                        <p><span className="text-large">
                            My current interests include Large Language Models, Generative AI, multi-agent systems, cloud architecture, MLOps and computer vision, particularly for sports analytics. In the sections below, I present some of my projects related to these fields.
                        </span></p>

                        <div className='column about-content' ref="box4">
                            <h6><span className="section-title">FAVORITE TECHNOLOGIES :</span></h6>

                            <p><span className="text-large">
                                Throughout my journey in data science, engineering, and cloud computing, I’ve developed a deep passion for technologies that enable me to transform complex problems into practical solutions. Here’s a glimpse of my favorites:
                            </span></p>

                            <ul className="text-large">
                                <li><strong>Python Ecosystem:</strong> My go-to language for data science, machine learning, backend development and cloud automation. Tools like Pandas, FastAPI, NumPy, Scikit-learn, PyTorch, TensorFlow and Boto3 are integral to my workflow.</li>

                                <li><strong>Large Language Models:</strong> I explore LLMs such as GPT and LLaMA for Generative AI applications, including RAG pipelines, multi-agent systems, prompt engineering and fine-tuning using QLoRA.</li>

                                <li><strong>Cloud Platforms:</strong> Experience with AWS and Azure, including services such as S3, Step Functions, Lambda, DynamoDB and cloud infrastructure automation.</li>

                                <li><strong>Database Systems:</strong> Experience with NoSQL databases such as MongoDB, DynamoDB and Neo4j, as well as relational databases such as PostgreSQL.</li>

                                <li><strong>Computer Vision:</strong> Leveraging frameworks like OpenCV and PyTorch for image processing, deep learning and sports analytics.</li>

                                <li><strong>Version Control:</strong> Git and GitLab for seamless collaboration and project management.</li>

                                <li><strong>Version Control:</strong> Git and GitLab for seamless collaboration and project management.</li>

                                <li><strong>App Containerization:</strong> Developing and maintaining Dockerfiles and Docker Compose configurations for multi-container applications, streamlining development and deployment processes.</li>

                                <li><strong>Data Engineering:</strong> Building ETL pipelines, automating data processing and developing APIs to connect different applications and services.</li>

                                <li><strong>MLOps & CI/CD:</strong> Experimenting with automated machine learning workflows, model deployment and continuous integration.</li>
                            </ul>

                            <div className='column image-column' ref="box5">
                                <p>Here is a <strong>DALL·E-generated</strong> technology stack image:</p>
                                <img src='/Abouabdallah/Images/dale.png' alt='Anwar Abouabdallah - Data Scientist and Python Developer, Tech Stack' style={{ width: '50%', height: 'auto' }} />
                            </div>
                        </div>

                        <h6><span className="section-title">Hobbies :</span></h6>

                        <p><span className="text-large">
                            <ul>
                                <li>
                                    Sports:
                                    <ul>
                                        <li>
                                            Tennis (former FFT ranking: 15).
                                        </li>
                                        <li>
                                            My current level: 15/3 (4.0 US ranking) / <a href="https://www.google.fr/maps/place/Stade+Andr%C3%A9+N%C3%A8gre/@44.788858,-0.6845236,17z/data=!3m1!4b1!4m6!3m5!1s0xd54dbe6b6beefd1:0xa0cf5da1d117f2b0!8m2!3d44.788858!4d-0.6819433!16s%2Fg%2F12hlmj37f?entry=ttu&g_ep=EgoyMDI0MTIxMS4wIKXMDSoASAFQAw%3D%3D" target="_blank">meet me here Friday</a>
                                        </li>
                                        <li>
                                            Football (five-a-side or futsal).
                                        </li>
                                    </ul>
                                </li>

                                <li>
                                    Writing and reading.
                                </li>
                            </ul>
                        </span></p>

                    </div>
                </div>
            </>
        )
    }
}

export default About;
