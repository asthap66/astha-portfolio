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
    images: [],
  },
  {
    title: '8×8 Weight-Stationary Systolic Array Accelerator',
    description:
      'A hardware accelerator designed in SystemVerilog for efficient matrix multiplication using a weight-stationary architecture. I worked on the AMBA AHB subordinate interface and top-level system integration, enabling communication between the accelerator and the larger system-on-chip.',
    images: [],
  },
  {
    title: 'SEC Cybersecurity Disclosure System',
    description:
      'A cloud-hosted backend system for tracking cybersecurity incidents and managing SEC disclosure deadlines. I developed REST API endpoints, business logic, validation mechanisms, and automated regression tests using Python, FastAPI, PostgreSQL, and Google Cloud.',
    images: [],
    githubComingSoon: true,
  },
  {
  title: 'Holo-Adapt',
  description:
    'A gesture-controlled holographic display that uses a wearable glove and Pepper’s Ghost technology to enable interactive exploration of 3D content. As a member of the controls subsystem team, I implemented Bluetooth communication between ESP32 microcontrollers, integrating sensor data transmission with the animation subsystem and debugging wireless communication and memory allocation issues.',
  images: [],
},
{
  title: 'Smartwatch',
  description:
    'A wearable embedded system designed to track heart rate, physical movement, sleep activity, and other health metrics. Developed through Embedded Systems @ Purdue, I contributed to the hardware subsystem through sensor integration, PCB design, and hardware interfacing.',
  images: [],
},
]