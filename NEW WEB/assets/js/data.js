export const aiCategories = [
    { id: 'text', name: 'Text / Chat AI', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { id: 'research', name: 'Search / Research AI', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'image', name: 'Image / Design AI', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'video', name: 'Video AI', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
    { id: 'audio', name: 'Audio / Voice / Music AI', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' },
    { id: 'coding', name: 'Coding / Developer AI', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
    { id: 'writing', name: 'Writing / Content AI', icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z' },
    { id: 'productivity', name: 'Productivity / Automation AI', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
];

export const aiTools = [
    // Text / Chat AI
    {
        name: 'ChatGPT',
        category: 'text',
        description: 'Advanced conversational AI by OpenAI for any task.',
        url: 'https://chat.openai.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Gemini',
        category: 'text',
        description: 'Google’s most capable AI model for text, images, and more.',
        url: 'https://gemini.google.com',
        logo: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304fb6291586f6b3.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Claude',
        category: 'text',
        description: 'Helpful, harmless, and honest AI assistant by Anthropic.',
        url: 'https://claude.ai',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Claude_AI_logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Microsoft Copilot',
        category: 'text',
        description: 'Your everyday AI companion powered by GPT-4.',
        url: 'https://copilot.microsoft.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Microsoft_Copilot_logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Perplexity AI',
        category: 'text',
        description: 'AI-powered search engine for accurate, sourced answers.',
        url: 'https://www.perplexity.ai',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Perplexity_Logo.svg/512px-Perplexity_Logo.svg.png',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Poe',
        category: 'text',
        description: 'Fast, helpful AI chat from Quora.',
        url: 'https://poe.com',
        logo: 'https://qph.cf2.quoracdn.net/main-qimg-d6c60a6470545206755d04f635532535',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Grok',
        category: 'text',
        description: 'Conversational AI by xAI with real-time knowledge.',
        url: 'https://x.ai',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Grok_Logo.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'YouChat',
        category: 'text',
        description: 'AI search assistant that helps you get things done.',
        url: 'https://you.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/You.com_logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'HuggingChat',
        category: 'text',
        description: 'Open-source AI chat by Hugging Face.',
        url: 'https://huggingface.co/chat',
        logo: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Pi AI',
        category: 'text',
        description: 'Your personal AI, designed to be supportive and smart.',
        url: 'https://pi.ai',
        logo: 'https://pi.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    // Search / Research AI
    {
        name: 'Elicit',
        category: 'research',
        description: 'Analyze research papers at superhuman speed.',
        url: 'https://elicit.com',
        logo: 'https://elicit.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Consensus',
        category: 'research',
        description: 'Evidence-based answers, faster.',
        url: 'https://consensus.app',
        logo: 'https://consensus.app/logo.png',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Scite',
        category: 'research',
        description: 'Smart citations for better research.',
        url: 'https://scite.ai',
        logo: 'https://scite.ai/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Connected Papers',
        category: 'research',
        description: 'Explore connected scientific papers in a visual graph.',
        url: 'https://www.connectedpapers.com',
        logo: 'https://www.connectedpapers.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Research Rabbit',
        category: 'research',
        description: 'Reimagine your research with AI-powered mapping.',
        url: 'https://www.researchrabbit.ai',
        logo: 'https://www.researchrabbit.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Explainpaper',
        category: 'research',
        description: 'Upload a paper, highlight confusing text, get an explanation.',
        url: 'https://www.explainpaper.com',
        logo: 'https://www.explainpaper.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Wolfram Alpha',
        category: 'research',
        description: 'Computational intelligence and scientific knowledge.',
        url: 'https://www.wolframalpha.com',
        logo: 'https://www.wolframalpha.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    // Image / Design AI
    {
        name: 'Midjourney',
        category: 'image',
        description: 'High-quality artistic image generation via Discord.',
        url: 'https://www.midjourney.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'DALL·E',
        category: 'image',
        description: 'Realistic image generation from text by OpenAI.',
        url: 'https://openai.com/dall-e',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Leonardo AI',
        category: 'image',
        description: 'Full creative control for high-quality assets.',
        url: 'https://leonardo.ai',
        logo: 'https://cdn.prod.website-files.com/64073f154a7266738986d389/640742183f3e1f13b735f4dd_Leonardo_Logo_White.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Adobe Firefly',
        category: 'image',
        description: 'Generative AI for creative expression by Adobe.',
        url: 'https://firefly.adobe.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Firefly_logo.png',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Playground AI',
        category: 'image',
        description: 'Create art and images with easy-to-use AI tools.',
        url: 'https://playgroundai.com',
        logo: 'https://ph-files.imgix.net/709db548-bec4-4796-98dc-197e3fb63d08.png?auto=format&auto=compress&codec=mozjpeg&cs=strip',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Ideogram',
        category: 'image',
        description: 'Advanced text-to-image generation with typography.',
        url: 'https://ideogram.ai',
        logo: 'https://ideogram.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'BlueWillow',
        category: 'image',
        description: 'User-friendly AI art generator.',
        url: 'https://www.bluewillow.ai',
        logo: 'https://www.bluewillow.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'NightCafe',
        category: 'image',
        description: 'AI art generator and community.',
        url: 'https://nightcafe.studio',
        logo: 'https://nightcafe.studio/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Artbreeder',
        category: 'image',
        description: 'Collaborative AI art and image breeding.',
        url: 'https://www.artbreeder.com',
        logo: 'https://www.artbreeder.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    // Video AI
    {
        name: 'Runway',
        category: 'video',
        description: 'Next-generation creative tools for cinema-quality video.',
        url: 'https://runwayml.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Runway_Gen-2_Logo.png',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Pika',
        category: 'video',
        description: 'An idea-to-video platform that sets your creativity in motion.',
        url: 'https://pika.art',
        logo: 'https://pika.art/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Kaiber',
        category: 'video',
        description: 'Transform ideas into high-quality AI videos.',
        url: 'https://www.kaiber.ai',
        logo: 'https://www.kaiber.ai/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Sora',
        category: 'video',
        description: 'OpenAI’s groundbreaking text-to-video model.',
        url: 'https://openai.com/sora',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg',
        isInfo: true,
        pricing: 'Paid'
    },
    {
        name: 'Luma AI',
        category: 'video',
        description: 'Capture 3D and generate video with AI.',
        url: 'https://lumalabs.ai',
        logo: 'https://lumalabs.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Synthesia',
        category: 'video',
        description: 'Create professional AI videos from text.',
        url: 'https://www.synthesia.io',
        logo: 'https://assets-global.website-files.com/61dc0796f359b6145bc06ea6/61dc0796f359b6695bc06eec_Synthesia%20Logo.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'HeyGen',
        category: 'video',
        description: 'AI video generator for business.',
        url: 'https://www.heygen.com',
        logo: 'https://assets-global.website-files.com/63fdcbe48aa020c0a5493507/649e23c416c97c7d060243e3_HeyGen-logo.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'InVideo AI',
        category: 'video',
        description: 'Turn text into video with AI-generated stock media.',
        url: 'https://invideo.io',
        logo: 'https://invideo.io/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Veed AI',
        category: 'video',
        description: 'Online video suite with AI editing tools.',
        url: 'https://www.veed.io',
        logo: 'https://www.veed.io/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Descript',
        category: 'video',
        description: 'All-in-one video and audio editing, as easy as a doc.',
        url: 'https://www.descript.com',
        logo: 'https://www.descript.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    // Audio / Voice / Music AI
    {
        name: 'ElevenLabs',
        category: 'audio',
        description: 'Lifelike AI voice generator and text-to-speech.',
        url: 'https://elevenlabs.io',
        logo: 'https://elevenlabs.io/static/img/favicon/favicon-192x192.png',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'PlayHT',
        category: 'audio',
        description: 'Convert text into ultra-realistic AI voices.',
        url: 'https://play.ht',
        logo: 'https://play.ht/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Murf AI',
        category: 'audio',
        description: 'Go from text to speech with a versatile AI voice generator.',
        url: 'https://murf.ai',
        logo: 'https://murf.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Suno AI',
        category: 'audio',
        description: 'Make a song about anything.',
        url: 'https://suno.ai',
        logo: 'https://suno.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Soundraw',
        category: 'audio',
        description: 'Royalty-free AI music generator.',
        url: 'https://soundraw.io',
        logo: 'https://soundraw.io/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'AIVA',
        category: 'audio',
        description: 'The Artificial Intelligence Virtual Artist.',
        url: 'https://www.aiva.ai',
        logo: 'https://www.aiva.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Voicemaker',
        category: 'audio',
        description: 'Text to Speech Converter.',
        url: 'https://voicemaker.in',
        logo: 'https://voicemaker.in/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Lalal.ai',
        category: 'audio',
        description: 'Extract vocal and instrumental tracks from any audio.',
        url: 'https://www.lalal.ai',
        logo: 'https://www.lalal.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Boomy',
        category: 'audio',
        description: 'Make instant music with Artificial Intelligence.',
        url: 'https://boomy.com',
        logo: 'https://boomy.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Cleanvoice AI',
        category: 'audio',
        description: 'Remove filler words and mouth sounds from audio.',
        url: 'https://cleanvoice.ai',
        logo: 'https://cleanvoice.ai/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    // Coding / Developer AI
    {
        name: 'GitHub Copilot',
        category: 'coding',
        description: 'The world’s most widely adopted AI developer tool.',
        url: 'https://github.com/features/copilot',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Codeium',
        category: 'coding',
        description: 'Free AI-powered code autocomplete and search.',
        url: 'https://codeium.com',
        logo: 'https://codeium.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Replit AI',
        category: 'coding',
        description: 'Build software faster with AI integrated into your IDE.',
        url: 'https://replit.com',
        logo: 'https://replit.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Tabnine',
        category: 'coding',
        description: 'AI assistant for software developers.',
        url: 'https://www.tabnine.com',
        logo: 'https://www.tabnine.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Amazon CodeWhisperer',
        category: 'coding',
        description: 'Build applications faster with AI.',
        url: 'https://aws.amazon.com/codewhisperer',
        logo: 'https://d1.awsstatic.com/acs/icons/ml/Amazon-CodeWhisperer.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Sourcegraph Cody',
        category: 'coding',
        description: 'AI coding assistant that knows your codebase.',
        url: 'https://sourcegraph.com/cody',
        logo: 'https://sourcegraph.com/.assets/img/sourcegraph-mark.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Cursor',
        category: 'coding',
        description: 'The AI-first code editor.',
        url: 'https://www.cursor.sh',
        logo: 'https://www.cursor.sh/brand/icon.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Blackbox AI',
        category: 'coding',
        description: 'AI coding assistant to code faster.',
        url: 'https://www.useblackbox.io',
        logo: 'https://www.useblackbox.io/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'AskCodi',
        category: 'coding',
        description: 'Your personal AI coding assistant.',
        url: 'https://www.askcodi.com',
        logo: 'https://www.askcodi.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    // Writing / Content AI
    {
        name: 'Jasper AI',
        category: 'writing',
        description: 'AI-powered content platform for enterprise marketing.',
        url: 'https://www.jasper.ai',
        logo: 'https://www.jasper.ai/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Writesonic',
        category: 'writing',
        description: 'AI writer for SEO and content.',
        url: 'https://writesonic.com',
        logo: 'https://writesonic.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Copy.ai',
        category: 'writing',
        description: 'AI marketing copy generator.',
        url: 'https://www.copy.ai',
        logo: 'https://assets-global.website-files.com/6005fac27a57a796699956aa/6005fac27a57a748999956e8_copy-ai-logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Rytr',
        category: 'writing',
        description: 'A better, faster way to write profile, blogs, and more.',
        url: 'https://rytr.me',
        logo: 'https://rytr.me/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'QuillBot',
        category: 'writing',
        description: 'AI-powered paraphrasing tool.',
        url: 'https://quillbot.com',
        logo: 'https://quillbot.com/favicon.png',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Sudowrite',
        category: 'writing',
        description: 'The AI writing partner for creative writers.',
        url: 'https://www.sudowrite.com',
        logo: 'https://www.sudowrite.com/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Wordtune',
        category: 'writing',
        description: 'Your personal writing companion.',
        url: 'https://www.wordtune.com',
        logo: 'https://www.wordtune.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'TextCortex',
        category: 'writing',
        description: 'AI companion for your writing needs.',
        url: 'https://textcortex.com',
        logo: 'https://textcortex.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Grammarly',
        category: 'writing',
        description: 'AI writing assistance for clear, effective communication.',
        url: 'https://www.grammarly.com',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Grammarly_logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    // Productivity / Automation AI
    {
        name: 'Notion AI',
        category: 'productivity',
        description: 'Work faster, write better, and think bigger within Notion.',
        url: 'https://www.notion.so/product/ai',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Zapier AI',
        category: 'productivity',
        description: 'Automate workflows with AI.',
        url: 'https://zapier.com/ai',
        logo: 'https://cdn.zapier.com/zapier/images/logos/zapier-logo.svg',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Bardeen AI',
        category: 'productivity',
        description: 'AI automation for your browser.',
        url: 'https://www.bardeen.ai',
        logo: 'https://www.bardeen.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Taskade',
        category: 'productivity',
        description: 'AI-powered productivity for teams.',
        url: 'https://www.taskade.com',
        logo: 'https://www.taskade.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Motion',
        category: 'productivity',
        description: 'AI that plans your day automatically.',
        url: 'https://www.usemotion.com',
        logo: 'https://www.usemotion.com/favicon.ico',
        isInfo: false,
        pricing: 'Paid'
    },
    {
        name: 'Tome AI',
        category: 'productivity',
        description: 'The AI-powered storytelling format.',
        url: 'https://tome.app',
        logo: 'https://tome.app/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Reclaim AI',
        category: 'productivity',
        description: 'Smart AI scheduling for your calendar.',
        url: 'https://reclaim.ai',
        logo: 'https://reclaim.ai/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    },
    {
        name: 'Magical AI',
        category: 'productivity',
        description: 'Automate repetitive tasks with AI.',
        url: 'https://www.getmagical.com',
        logo: 'https://www.getmagical.com/favicon.ico',
        isInfo: false,
        pricing: 'Free'
    }
];
