export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  title: string
  description: string
  images: ProjectImage[]
  githubUrl?: string
  githubComingSoon?: boolean
}

export const projects: Project[] = [
  {
    title: 'GAC',
    description:
      'An embedded control system designed to automate espresso extraction on a Gaggia Classic Pro. My work focuses on developing C++ control software, PID-based temperature and pressure regulation, finite state machines, and safety mechanisms for consistent and reliable operation.',
    images: [{ src: `${import.meta.env.BASE_URL}images/projects/gac/73CJvbGveptMCdjVbTZswT.jpg`, alt: 'A Gaggia Classic espresso machine' }],
  },
  {
    title: '8×8 Weight-Stationary Systolic Array Accelerator',
    description:
      'A hardware accelerator designed in SystemVerilog for efficient matrix multiplication using a weight-stationary architecture. I worked on the AMBA AHB subordinate interface and top-level system integration, enabling communication between the accelerator and the larger system-on-chip.',
    images: [{ src: `${import.meta.env.BASE_URL}images/projects/systolic-array/systolic-array-architecture.png`, alt: 'Architecture diagram showing an AHB master, subordinate interface, and 8 by 8 systolic array' }],
  },
  {
    title: 'SEC Cybersecurity Disclosure System',
    description:
      'A cloud-hosted backend system for tracking cybersecurity incidents and managing SEC disclosure deadlines. I developed REST API endpoints, business logic, validation mechanisms, and automated regression tests using Python, FastAPI, PostgreSQL, and Google Cloud.',
    images: [{ src: `${import.meta.env.BASE_URL}images/projects/sec-disclosure/sec-system-architecture.png`, alt: 'Architecture diagram showing API clients, the FastAPI backend, and PostgreSQL database' }],
    githubUrl: 'https://github.com/asthap66/sec-project-ece30861',
  },
  {
  title: 'Holo-Adapt',
  description:
    'A gesture-controlled holographic display that uses a wearable glove and Pepper’s Ghost technology to enable interactive exploration of 3D content. As a member of the controls subsystem team, I implemented Bluetooth communication between ESP32 microcontrollers, integrating sensor data transmission with the animation subsystem and debugging wireless communication and memory allocation issues.',
  images: [{ src: `${import.meta.env.BASE_URL}images/projects/holo-adapt/IMG_5186.jpg`, alt: 'Holo-Adapt team standing beside their display' }],
},
{
  title: 'Smartwatch',
  description:
    'A wearable embedded system designed to track heart rate, physical movement, sleep activity, and other health metrics. Developed through Embedded Systems @ Purdue, I contributed to the hardware subsystem through sensor integration, PCB design, and hardware interfacing.',
  images: [{ src: `${import.meta.env.BASE_URL}images/projects/smart-watch/DSC03905-display.webp`, alt: 'Smartwatch project team standing together outdoors' }],
},
]