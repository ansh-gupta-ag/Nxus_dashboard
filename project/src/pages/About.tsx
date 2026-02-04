import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Users, Target, Shield, Zap } from 'lucide-react';

const About = () => {
    const stats = [
        { label: 'Users', value: '10K+' },
        { label: 'Countries', value: '50+' },
        { label: 'Uptime', value: '99.9%' },
    ];

    const features = [
        {
            icon: <Users className="w-6 h-6 text-primary" />,
            title: 'Community Driven',
            description: 'Built by the community, for the community. We believe in open source and shared knowledge.'
        },
        {
            icon: <Target className="w-6 h-6 text-primary" />,
            title: 'Focused Mission',
            description: 'Our mission is to connect developers and creators worldwide through seamless technology.'
        },
        {
            icon: <Shield className="w-6 h-6 text-primary" />,
            title: 'Secure & Private',
            description: 'Your data privacy is our top priority. We use industry-standard encryption and security practices.'
        },
        {
            icon: <Zap className="w-6 h-6 text-primary" />,
            title: 'Lightning Fast',
            description: 'Optimized for speed and performance, ensuring the best possible user experience.'
        }
    ];

    return (
        <>
            <Helmet>
                <title>About Us | Nexus</title>
                <meta name="description" content="Learn more about Nexus and our mission to connect the world." />
            </Helmet>

            <div className="bg-background">
                {/* Hero Section */}
                <div className="relative isolate overflow-hidden pt-14 pb-16 sm:pb-32">
                    <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
                    </div>

                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:py-32 text-center">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
                            >
                                We are changing the way people <span className="text-primary">connect</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="mt-6 text-lg leading-8 text-muted-foreground"
                            >
                                Nexus is more than just a platform; it's a movement. We're dedicated to bringing people together in meaningful ways through innovative technology.
                            </motion.p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="mx-auto flex max-w-xs flex-col gap-y-4"
                                >
                                    <dt className="text-base leading-7 text-muted-foreground">{stat.label}</dt>
                                    <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{stat.value}</dd>
                                </motion.div>
                            ))}
                        </dl>
                    </div>
                </div>

                {/* Features */}
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary">Everything you need</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Built for modern teams
                        </p>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            Our platform provides all the tools you need to succeed in today's digital landscape.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-16 group"
                                >
                                    <dt className="text-base font-semibold leading-7 text-foreground">
                                        <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary group-hover:bg-primary/20 transition-colors">
                                            {feature.icon}
                                        </div>
                                        {feature.title}
                                    </dt>
                                    <dd className="mt-2 text-base leading-7 text-muted-foreground">
                                        {feature.description}
                                    </dd>
                                </motion.div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </>
    );
};

export default About;
