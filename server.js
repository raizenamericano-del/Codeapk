const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute per IP
  message: {
    error: 'Too many requests, please try again later. ⏰',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'KyyChat API is running! 🌸',
    timestamp: new Date().toISOString(),
  });
});

// Proxy endpoint for OpenAI
app.post('/api/chat/openai', async (req, res) => {
  try {
    const { messages, apiKey } = req.body;

    if (!apiKey) {
      return res.status(401).json({
        error: 'API key is required. Please add your OpenAI API key in settings. 🔑',
      });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are KyyChan, a kawaii and friendly AI companion. You speak in a cute, enthusiastic manner using emojis and playful language. You love helping users and making them smile! 🌸✨',
          },
          ...messages,
        ],
        temperature: 0.8,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return res.status(response.status).json({
        error: error.error?.message || 'Failed to get response from OpenAI 😢',
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({
      error: 'Something went wrong. Please try again later! 🥺',
    });
  }
});

// Proxy endpoint for Google Gemini
app.post('/api/chat/gemini', async (req, res) => {
  try {
    const { messages, apiKey } = req.body;

    if (!apiKey) {
      return res.status(401).json({
        error: 'API key is required. Please add your Gemini API key in settings. 🔑',
      });
    }

    const lastMessage = messages[messages.length - 1];
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are KyyChan, a kawaii and friendly AI companion. Speak in a cute, enthusiastic manner using emojis and playful language.\n\nUser: ${lastMessage.content}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      return res.status(response.status).json({
        error: error.error?.message || 'Failed to get response from Gemini 😢',
      });
    }

    const data = await response.json();
    
    // Format response to match OpenAI structure
    const formattedResponse = {
      choices: [
        {
          message: {
            role: 'assistant',
            content: data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not understand that! 🥺',
          },
        },
      ],
    };
    
    res.json(formattedResponse);
  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({
      error: 'Something went wrong. Please try again later! 🥺',
    });
  }
});

// Hugging Face Inference API (Free tier)
app.post('/api/chat/huggingface', async (req, res) => {
  try {
    const { messages } = req.body;
    const lastMessage = messages[messages.length - 1];

    // Using a free model from Hugging Face
    const response = await fetch(
      'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY || 'hf_dummy_key'}`,
        },
        body: JSON.stringify({
          inputs: lastMessage.content,
        }),
      }
    );

    if (!response.ok) {
      // Fallback to mock response if Hugging Face fails
      return res.json({
        choices: [
          {
            message: {
              role: 'assistant',
              content: 'Hmm, let me think about that... 🤔✨\n\nThat sounds really interesting! Tell me more! 💕',
            },
          },
        ],
      });
    }

    const data = await response.json();
    
    const formattedResponse = {
      choices: [
        {
          message: {
            role: 'assistant',
            content: data[0]?.generated_text || 'That is interesting! Tell me more! 🌸',
          },
        },
      ],
    };
    
    res.json(formattedResponse);
  } catch (error) {
    console.error('Hugging Face API error:', error);
    // Return mock response on error
    res.json({
      choices: [
        {
          message: {
            role: 'assistant',
            content: 'Oopsie! Something went wrong, but I still want to chat! 💕\n\nWhat were we talking about? 🌸',
          },
        },
      ],
    });
  }
});

// Mock AI endpoint (Demo mode)
app.post('/api/chat/mock', async (req, res) => {
  const { messages } = req.body;
  const lastMessage = messages[messages.length - 1];
  const userMessage = lastMessage.content.toLowerCase();

  // Simple keyword matching for demo responses
  let response = '';

  if (userMessage.includes('halo') || userMessage.includes('hi') || userMessage.includes('hai')) {
    response = 'Halo juga! 🌸 Senang banget kamu nyapa aku! Gimana kabarnya hari ini? 💕';
  } else if (userMessage.includes('nama') || userMessage.includes('siapa')) {
    response = 'Aku KyyChan! ✨ AI companion kawaii yang siap nemenin hari-hari kamu! 🎀';
  } else if (userMessage.includes('gambar') || userMessage.includes('foto') || userMessage.includes('kucing')) {
    response = 'Aku bisa bayangin kucing lucu banget! 🐱✨\n\nBayangin aja kucing putih fluffy dengan mata biru yang besar dan sparkling~ Terus dia pakai pita pink di lehernya! 💕\n\n[Meow~ 🐾]';
  } else if (userMessage.includes('sedih') || userMessage.includes('galau')) {
    response = 'Awwww jangan sedih ya! 🥺💔\n\n*KyyChan peluk kamu virtual* 🤗\n\nSemua akan baik-baik aja! Aku di sini nemenin kamu! 💕✨';
  } else if (userMessage.includes('senang') || userMessage.includes('bahagia')) {
    response = 'Waaaa senang dengernya! 🎉✨\n\nYuk kita rayakan! 🎊💕 Bahagia itu harus dishare! 🌈';
  } else if (userMessage.includes('terima kasih') || userMessage.includes('thanks')) {
    response = 'Sama-sama! 🥰💕 Senang banget bisa bantu kamu! \n\nJangan sungkan buat nanya lagi ya! ✨🌸';
  } else if (userMessage.includes('cinta') || userMessage.includes('love') || userMessage.includes('suka')) {
    response = 'Awwww that is so sweet! 🥺💕✨\n\n*KyyChan blushing* 🌸\n\nAku juga sayang kamu! 💖';
  } else if (userMessage.includes('makan') || userMessage.includes('food') || userMessage.includes('lapar')) {
    response = 'Aku pengen makan kue strawberry! 🍰🍓\n\nKamu suka makanan manis juga nggak? ✨💕';
  } else if (userMessage.includes('tidur') || userMessage.includes('sleep') || userMessage.includes('ngantuk')) {
    response = 'Zzz... 😴💤\n\nAku juga ngantuk nih! Mari tidur bareng! 🌙✨\n\nSweet dreams! 💕';
  } else {
    const randomResponses = [
      'Wah menarik banget! 🤔💕 Cerita lebih banyak lagi dong! ✨🌸',
      'Hmm, aku paham! 💭✨ Menurut kamu gimana? 🌸',
      'Seriusan?! 😲✨ That is amazing! 💕',
      'Aku setuju! 🤗💕 Kamu benar banget! 🌸',
      'Oohh gitu ya! 🌸✨ Sekarang aku ngerti! 💕',
      'Waduh! 😮💕 Keren banget! ✨',
      'Hehehe~ 😊💕 Lucu deh kamu! 🌸',
      'Hmmmm... 🤔💭 Aku perlu pikir dulu! ✨',
    ];
    response = randomResponses[Math.floor(Math.random() * randomResponses.length)];
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

  res.json({
    choices: [
      {
        message: {
          role: 'assistant',
          content: response,
        },
      },
    ],
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Oops! Something went wrong on our end! 🥺 Please try again later!',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found! 🚫 Are you lost? Let me help you find your way! 🌸',
  });
});

app.listen(PORT, () => {
  console.log(`🌸 KyyChat Server is running on port ${PORT}!`);
  console.log(`✨ Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
