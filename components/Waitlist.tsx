
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import Label from './ui/Label';
import Textarea from './ui/Textarea';
import { supabase } from '@/lib/supabase';

const Waitlist: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [reason, setReason] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) {
            setStatus('error');
            setMessage('Please fill in your name and email.');
            return;
        }
        setStatus('submitting');
        setMessage('');

        // Insert into Supabase
        const { error } = await supabase.from('waitlist').insert({
            name: name.trim(),
            email: email.trim(),
            reason: reason.trim() || null,
        });

        if (error) {
            setStatus('error');
            setMessage(error.message || 'Failed to join waitlist. Please try again.');
            return;
        }

        setStatus('success');
        setMessage('Thank you! You have been added to the waitlist.');
        setName('');
        setEmail('');
        setReason('');

        setTimeout(() => {
            setStatus('idle');
            setMessage('');
        }, 5000);
    };

    return (
        <section id="waitlist-section" className="py-20 sm:py-32 px-4 bg-[#0A0A0A]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Join The Waitlist
                    </h2>
                    <p className="mt-4 text-lg text-neutral-400">
                        Be the first to know when memberships become available. Secure your spot in the future of nightlife.
                    </p>
                </div>

                <div className="mt-16 max-w-2xl mx-auto">
                     <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[var(--brand-violet)] to-[var(--brand-gold)] rounded-2xl blur opacity-20 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <Card className="relative">
                            <form onSubmit={handleSubmit}>
                                <CardHeader>
                                    <CardTitle>Reserve Your Place</CardTitle>
                                    <CardDescription>
                                        An exclusive invitation awaits. Provide your details below.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid w-full items-center gap-1.5">
                                        <Label htmlFor="name">Name</Label>
                                        <Input id="name" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required />
                                    </div>
                                    <div className="grid w-full items-center gap-1.5">
                                        <Label htmlFor="email">Email</Label>
                                        <Input type="email" id="email" placeholder="Your primary email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>
                                    <div className="grid w-full items-center gap-1.5">
                                        <Label htmlFor="reason">Reason for joining (Optional)</Label>
                                        <Textarea id="reason" placeholder="Tell us why you'd be a great fit for Cabana..." value={reason} onChange={(e) => setReason(e.target.value)} />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex-col items-start gap-4">
                                    <Button type="submit" variant="primary" className="w-full" disabled={status === 'submitting'}>
                                        {status === 'submitting' ? 'Submitting...' : 'Join Now'}
                                    </Button>
                                    {message && (
                                        <p className={`text-sm ${status === 'error' ? 'text-red-400' : 'text-green-400'}`}>
                                            {message}
                                        </p>
                                    )}
                                </CardFooter>
                            </form>
                        </Card>
                     </div>
                </div>
            </div>
        </section>
    );
};

export default Waitlist;
