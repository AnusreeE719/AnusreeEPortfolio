import { fadeUp, staggerContainer } from "@/lib/animations"
import { motion } from "motion/react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "./ui/button"

export const About = () => {
  return (
    <motion.section
        initial='hidden'
        whileInView='visible'
        viewport={{once: true, amount: 0.3}}
        variants={staggerContainer(0)}
        className="mt-30 scroll-mt-10"
        id="about"
    >
        <SectionHeader 
            title="Transforming complexity into scalable solutions" 
            subtitle="About"
        />
        <motion.p
            variants={fadeUp}
            className="mt-4 text-neutral-300"
        >
            I'm a self-taught Full Stack Developer passionate about transforming complex problems into clear, intuitive digital experiences. Specialized in the Node.js/Express stack for robust backend development, alongside MongoDB/MySQL for data management, and React.js for modern frontend applications.
        </motion.p>
        <motion.p
            variants={fadeUp}
            className="mt-2 text-neutral-300"
        >
            A BCA graduate, I have 6 months of hands-on experience gained at a startup company, building scalable APIs and ensuring end-to-end functionality, from TypeScript frontend integration to AWS EC2 deployment. I am passionate about clean code, problem-solving, and delivering high-quality, impactful software.      </motion.p>
        <motion.div
        variants={fadeUp}
        transition={{ delay: 0.2 }}
        >
            <Button className="mt-5">Contact Me</Button>
        </motion.div>
    </motion.section>
  )
}

