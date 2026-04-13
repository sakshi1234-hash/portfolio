import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Supabase setup
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
let supabase = null;
if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Cosmic Portfolio Backend running smoothly' });
});

// Contact endpoint
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    
    if (!supabase) {
        return res.status(503).json({ error: 'Database service unavailable right now. Try again later.' });
    }

    try {
        const { data, error } = await supabase
            .from('contacts')
            .insert([{ name, email, subject, message }])
            .select();

        if (error) throw error;
        
        res.status(201).json({ success: true, message: 'Message sent successfully!', data });
    } catch (error) {
        console.error('Error saving contact:', error);
        res.status(500).json({ error: 'Failed to send message. Please try again.' });
    }
});

// Projects endpoint
app.get('/api/projects', async (req, res) => {
    if (!supabase) {
        return res.json({ data: [] }); // Fallback empty
    }
    try {
        const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json({ data });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
});

// Publications endpoint
app.get('/api/publications', async (req, res) => {
    if (!supabase) {
        return res.json({ data: [] }); // Fallback empty
    }
    try {
        const { data, error } = await supabase.from('publications').select('*').order('published_date', { ascending: false });
        if (error) throw error;
        res.json({ data });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch publications' });
    }
});

app.listen(PORT, () => {
    console.log(`Cosmic Server orbiting on port ${PORT}`);
});
