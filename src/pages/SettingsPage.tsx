import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export const SettingsPage: React.FC = () => {
    const navigate = useNavigate();
    const { profile, updateProfile, isLoading } = useAuthStore();
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [bio, setBio] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [coverUrl, setCoverUrl] = useState('');
    const [skills, setSkills] = useState('');
    const [interests, setInterests] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!profile) return;

        setFullName(profile.full_name || '');
        setUsername(profile.username || '');
        setBio(profile.bio || '');
        setAvatarUrl(profile.avatar_url || '');
        setCoverUrl(profile.cover_url || '');
        setSkills((profile.skills || []).join(', '));
        setInterests((profile.interests || []).join(', '));
    }, [profile]);

    const handleSave = async () => {
        if (!profile) return;

        setIsSaving(true);

        try {
            await updateProfile({
                full_name: fullName,
                username: username,
                bio: bio,
                avatar_url: avatarUrl,
                cover_url: coverUrl,
                skills: skills.split(',').map((value) => value.trim()).filter(Boolean),
                interests: interests.split(',').map((value) => value.trim()).filter(Boolean),
            });

            toast.success('Profile updated successfully!');
            navigate('/profile');
        } catch (error: any) {
            toast.error(error?.message || 'Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    if (!profile && isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 text-center">
                    <p className="text-lg text-gray-700 dark:text-gray-200">Loading profile settings...</p>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 text-center">
                    <p className="text-lg text-gray-700 dark:text-gray-200">No profile data found. Please refresh or try again.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
                                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl">
                                    Update your profile information, avatar, and personal preferences.
                                </p>
                            </div>
                            <Button variant="secondary" onClick={() => navigate('/profile')}>
                                Back to profile
                            </Button>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <Input
                                label="Full Name"
                                value={fullName}
                                onChange={(event) => setFullName(event.target.value)}
                                placeholder="Your full name"
                            />
                            <Input
                                label="Username"
                                value={username}
                                onChange={(event) => setUsername(event.target.value)}
                                placeholder="Your username"
                            />
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Bio
                                </label>
                                <textarea
                                    value={bio}
                                    onChange={(event) => setBio(event.target.value)}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-all duration-200"
                                    placeholder="A short bio about yourself"
                                />
                            </div>
                            <Input
                                label="Avatar URL"
                                value={avatarUrl}
                                onChange={(event) => setAvatarUrl(event.target.value)}
                                placeholder="https://..."
                            />
                            <Input
                                label="Cover Photo URL"
                                value={coverUrl}
                                onChange={(event) => setCoverUrl(event.target.value)}
                                placeholder="https://..."
                            />
                            <div className="md:col-span-2">
                                <Input
                                    label="Skills"
                                    value={skills}
                                    onChange={(event) => setSkills(event.target.value)}
                                    placeholder="e.g. Web design, React, AI"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Input
                                    label="Interests"
                                    value={interests}
                                    onChange={(event) => setInterests(event.target.value)}
                                    placeholder="e.g. Startups, Photography, Travel"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                Changes will be saved to your profile and reflected across the app.
                            </div>
                            <Button onClick={handleSave} isLoading={isSaving}>
                                Save Profile
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
