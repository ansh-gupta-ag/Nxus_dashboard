import { Mail, ArrowRight } from 'lucide-react';
import { User } from '../services/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface UserCardProps {
    user: User;
}

const UserCard = ({ user }: UserCardProps) => {
    return (
        <Link to={`/user/${user.id}`} className="block h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-card text-card-foreground rounded-xl shadow-sm border border-border/50 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all group h-full flex flex-col"
            >
                <div className="h-24 bg-gradient-to-r from-primary/80 to-blue-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-white/10" />
                    <div className="absolute -bottom-10 left-6">
                        <div className="w-20 h-20 rounded-2xl bg-background p-1.5 shadow-lg rotate-3 group-hover:rotate-0 transition-transform duration-300">
                            <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-primary-foreground font-bold text-2xl">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 pb-6 px-6 flex-grow flex flex-col">
                    <div className="mb-4">
                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 mb-1">
                            {user.name}
                        </h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            @{user.username}
                        </p>
                    </div>

                    <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            <Mail className="w-4 h-4" />
                            <span className="truncate">
                                {user.email}
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        View Profile
                        <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default UserCard;
