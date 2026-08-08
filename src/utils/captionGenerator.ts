import { Tone, CTA, Platform } from '../types';

interface CaptionPrompt {
  productName: string;
  targetAudience: string;
  promotionDetails: string;
  tone: Tone;
  cta: CTA;
  platform: Platform;
}

export function generateMarketingCaption(input: CaptionPrompt): { caption: string; hashtags: string[] } {
  const { productName, targetAudience, promotionDetails, tone, cta, platform } = input;

  // Emojis based on tone & platform
  const toneEmojis: Record<Tone, string[]> = {
    Friendly: ['😊', '✨', '☕', '❤️', '👋', '🌟'],
    Professional: ['📈', '💼', '🤝', '⚡', '📍', '🏆'],
    Fun: ['🎉', '🚀', '🔥', '🥳', '💥', '🥳'],
    Premium: ['💎', '✨', '🥂', '👑', '🕊️', '🌿'],
    Urgent: ['⏰', '🚨', '⏳', '⚡', '⚡', '💥'],
  };

  const getRandomEmoji = (t: Tone) => {
    const list = toneEmojis[t] || toneEmojis.Friendly;
    return list[Math.floor(Math.random() * list.length)];
  };

  const e1 = getRandomEmoji(tone);
  const e2 = getRandomEmoji(tone);

  // Platform specific headers and CTAs
  let ctaText = '';
  switch (cta) {
    case 'Shop Now':
      ctaText = '👉 Tap the link in bio or visit our online store to shop now!';
      break;
    case 'Sign Up':
      ctaText = '📲 Click the button below to sign up and claim your perk instantly!';
      break;
    case 'Contact Us':
      ctaText = '📩 Send us a DM or email us today to get started!';
      break;
    case 'DM to Order':
      ctaText = '💬 Send us a quick DM right now with "ORDER" to lock in this special offer!';
      break;
    case 'Visit Website':
      ctaText = '🌐 Head over to our website to explore the full collection!';
      break;
    case 'Book Appointment':
      ctaText = '📅 Schedule your spot today before appointments fill up!';
      break;
    case 'Claim Offer':
      ctaText = '🎁 Show this post or tap the link to redeem your exclusive offer!';
      break;
  }

  let body = '';

  if (tone === 'Professional') {
    body = `At ${productName || 'our business'}, we believe in delivering uncompromised quality tailored specifically for ${targetAudience || 'our valued customers'}.\n\n${promotionDetails ? `Special Offer: ${promotionDetails}` : 'Discover how our solution elevates your daily experience.'}\n\nWe invite you to take advantage of this exclusive opportunity.`;
  } else if (tone === 'Fun') {
    body = `Ready for something awesome? ${e1}${e2}\n\nWe are bringing you ${productName || 'our best lineup yet'}, designed especially for ${targetAudience || 'everyone who loves great deals'}!\n\n${promotionDetails ? `🔥 HERE IS THE SCOOP: ${promotionDetails}` : 'Trust us, you do not want to miss out on this!'}\n\nTell a friend and join the fun today!`;
  } else if (tone === 'Premium') {
    body = `Introducing ${productName || 'our signature offering'}. Craftsmanship, elegance, and distinct quality created for ${targetAudience || 'discerning individuals'}.\n\n${promotionDetails ? `Exclusive Privileges: ${promotionDetails}` : 'Experience sophistication redefined.'}\n\nElevate your standard today.`;
  } else if (tone === 'Urgent') {
    body = `⏰ LIMITED TIME ONLY! 🚨\n\nAttention ${targetAudience || 'everyone'}: ${productName || 'Our top recommendation'} is moving fast!\n\n${promotionDetails ? `⚡ SPECIAL PROMO: ${promotionDetails}` : 'Hurry before this offer expires!'}\n\nDon't wait until it's too late!`;
  } else {
    // Friendly
    body = `Hey everyone! ${e1} We are so excited to share ${productName || 'our latest favorite'} with you!\n\nSpecially crafted for ${targetAudience || 'our wonderful community'}.\n\n${promotionDetails ? `✨ Here's a little treat for you: ${promotionDetails}` : 'We can wait for you to try it out!'}\n\nWe'd love to hear what you think!`;
  }

  // Format according to Platform
  let fullCaption = '';

  if (platform === 'Email') {
    fullCaption = `Subject: ${tone === 'Urgent' ? '⏰ Limited Time: ' : tone === 'Premium' ? 'Exclusive Invite: ' : ''}${productName || 'Special Offer'} for ${targetAudience || 'you'}\n\nDear Valued Customer,\n\n${body}\n\n${ctaText}\n\nBest regards,\nThe Team`;
  } else if (platform === 'WhatsApp') {
    fullCaption = `*${productName || 'Special Announcement'}* ${e1}\n\n${body.replace(/\n\n/g, '\n\n')}\n\n📌 *${cta}*: ${ctaText}\n\nReply directly to this message for questions!`;
  } else if (platform === 'Instagram') {
    fullCaption = `${e1} ${productName ? productName.toUpperCase() : 'SPECIAL FEATURE'} ${e2}\n\n${body}\n\n${ctaText}`;
  } else {
    fullCaption = `${e1} ${productName || 'Check this out!'} ${e2}\n\n${body}\n\n${ctaText}`;
  }

  // Hashtags generator based on product and target
  const sanitize = (str: string) => str.replace(/[^a-zA-Z0-9]/g, '');
  const tags = new Set<string>();
  
  if (productName) {
    tags.add(`#${sanitize(productName)}`);
  }
  tags.add('#SmallBusiness');
  tags.add('#SupportLocal');
  tags.add('#SpecialOffer');
  
  if (tone === 'Premium') tags.add('#LuxuryLifestyle');
  if (tone === 'Urgent') tags.add('#FlashSale');
  if (platform === 'Instagram') tags.add('#InstaGood');
  if (platform === 'WhatsApp') tags.add('#CustomerCare');

  if (targetAudience) {
    const word = sanitize(targetAudience.split(' ')[0]);
    if (word.length > 2) tags.add(`#${word}`);
  }

  return {
    caption: fullCaption,
    hashtags: Array.from(tags),
  };
}
