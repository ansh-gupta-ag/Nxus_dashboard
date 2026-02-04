import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AlertCircle, Loader2, ArrowLeft, Globe, MapPin, Building2, Phone, Mail } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { fetchUsers, User } from '../services/api';
import { motion } from 'framer-motion';

const UserDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                setLoading(true);
                setError(null);
                // In a real app we would have a fetchUserById, but here we filter from all
                // or we could add a fetchUserById to api.ts if JSONPlaceholder supports it (it does: /users/1)
                const users = await fetchUsers();
                const foundUser = users.find(u => u.id === Number(id));

                if (foundUser) {
                    setUser(foundUser);
                } else {
                    setError('User not found');
                }
            } catch (err) {
                setError('Failed to load user details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading profile...</p>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                <h2 className="text-2xl font-bold mb-2">User not found</h2>
                <p className="text-muted-foreground mb-6">{error || "This user doesn't exist."}</p>
                <Link to="/" className="text-primary hover:underline">Back to Home</Link>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{user.name} | Nexus Profile</title>
                <meta name="description" content={`View profile of ${user.name}`} />
            </Helmet>

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Users
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden"
                >
                    {/* Banner */}
                    <div className="h-48 bg-gradient-to-r from-primary to-purple-600 relative">
                        <div className="absolute inset-0 bg-grid-white/10" />
                    </div>

                    <div className="px-8 pb-8">
                        <div className="relative -mt-16 mb-6 flex flex-col md:flex-row items-center md:items-end gap-6">
                            <div className="w-32 h-32 rounded-2xl bg-background p-1.5 shadow-xl">
                                <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-primary-foreground font-bold text-4xl">
                                    {user.name.charAt(0)}
                                </div>
                            </div>
                            <div className="text-center md:text-left flex-1 pb-2">
                                <h1 className="text-3xl font-bold">{user.name}</h1>
                                <p className="text-muted-foreground text-lg">@{user.username}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg border-b border-border pb-2">Contact Info</h3>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <Mail className="w-5 h-5 text-primary" />
                                        <span>{user.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <Phone className="w-5 h-5 text-primary" />
                                        <span>{user.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <Globe className="w-5 h-5 text-primary" />
                                        <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:underline">
                                            {user.website}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg border-b border-border pb-2">Address & Company</h3>
                                    <div className="flex items-start gap-3 text-muted-foreground">
                                        <MapPin className="w-5 h-5 text-primary mt-1" />
                                        <div>
                                            <p>{user.address.street}, {user.address.suite}</p>
                                            <p>{user.address.city}, {user.address.zipcode}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 text-muted-foreground">
                                        <Building2 className="w-5 h-5 text-primary mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">{user.company.name}</p>
                                            <p className="text-sm italic">"{user.company.catchPhrase}"</p>
                                            <p className="text-sm text-muted-foreground">{user.company.bs}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default UserDetail;
