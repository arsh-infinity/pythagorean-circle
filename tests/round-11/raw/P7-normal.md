# P7: Subvocal

I read your site, its preorder terms and page code, your YC launch text, and the FCC marketing rule. I read about the demo but did not watch the video.

## Most important problems

**1. There is no accuracy number.** You claim "speed of speech", a "beautiful scaling curve" and "genuinely compelling" cross-user performance, but show no axis or figure. The YC text says "200+ WPM and a reasonably low error rate". Speed without error rate is meaningless. You are taking money, so publish:
- word error rate, open vocabulary, on people not in the training set;
- results before and after the 20-sentence calibration;
- the number of speakers, hours of data and vocabulary;
- how much is the RF signal and how much is a language model guessing plausible text. Test with names, code, numbers and random word lists;
- mouthing and closed-mouth modes separately;
- sitting, walking, and after taking the glasses off and on again.

Published work gives readers a yardstick. The mSilent mmWave paper (2023) reports a 9.5% average word error rate, though in different conditions.

**2. The scarcity message doesn't fit your own figures.** The post says 500 units, "running out quickly". Your 8 November update reports **roughly 750 paid preorders**. The preorder page's public code contains `batchCapacity: 1e4`, meaning 10,000. There may be an innocent explanation, but someone will find it. State the true batch size, how many are left, and which batch a new buyer joins. Otherwise delete the urgency.

**3. The price and terms are missing.** Say it directly: $199 refundable deposit, $499 early price against $699, with tax, shipping and prescription lenses extra. US only. Q1 2027 is an estimate. "$200 discount off the final price" with no final price looks like a sales trick. The refund terms are your strongest reassurance, and the post doesn't mention them.

**4. The product being sold isn't the product shown.** The YC text says the hardware "looks a lot worse than the product we intend to ship". The site says images show "current design direction" and specifications are still being developed. Q1 2027 begins within days. Going from prototype to certified, manufactured eyewear in months is very ambitious. Show today's actual device from all sides, including any cable, box or attached computer. List what remains: tooling, certification, battery, assembly partner. Give a realistic worst-case date.

**5. Safety and FCC status are absent.** You transmit radio waves *through the head*, all day, next to the eyes and brain. "Similar to Bluetooth" is not an answer. Give frequency, transmit power, duty cycle, and SAR or power-density results from an independent lab. Your preorder page does say delivery is "subject to FCC approval"; put that in the post. FCC rule 2.803 allows conditional sales before authorisation but requires prominent disclosures, including on refunds. Ask a lawyer to check your wording. Also say who should not use it, such as people with implants.

## Claims that will be challenged

- **"Internal speech."** The edit says you needn't move your lips, then says it is like mouthing with your mouth closed. That is still movement, and "internal speech" suggests mind reading. Use "closed-mouth articulation", and say how accurate it is, how long it takes to learn, and whether Dave used it.
- **"EMG wouldn't work."** It wouldn't suit *your* product. AlterEgo's company is still pursuing a neuromuscular wearable. RF also suffers from placement shifts and interference, two of the problems you blame on EMG. Explain how you handle glasses sliding down a nose, crowded 2.4 GHz rooms and a wearer turning their head.
- **"Foundation models"** trained on booth recordings in your office. Quantify, or use a plainer term.
- **"From first principles"** conflicts with a story of trial and error. The trial and error is more believable.
- **The demo.** One YC partner, your own investor, is not independent evidence. Show unedited runs with strangers choosing their own sentences, errors included.

## Missing essentials

- **Privacy.** Does decoding happen on the glasses, the computer or your servers? The current policy covers only the website and preorders, and says product data will get a later notice. Facial RF signals may count as biometric data. Buyers dictating confidential work will ask now.
- **Activation.** How does it know you intend to dictate, and aren't chewing, smiling or talking to someone?
- **Latency and correction.** How do you silently fix a wrong word? Without that, errors cancel the speed benefit.
- **Basics.** Battery life, weight, supported operating systems, offline use, subscription, languages, accents, beards, braces, dental metal, existing prescriptions.
- **After purchase.** Does it stop working if the company closes?

## An audience you overlook

People who have lost their voice may need this far more than library users. Do not make medical claims, but say whether you have tested with them, and whether the model depends on typical articulation.

## Presentation

- The story is long and the facts come late. Open with a 20-second clip, error rate, price and status. Move the hackathon history down.
- Three key links are Google Drive files, truncated in this text. Host them properly and test them while logged out.
- You use both subvocal.company and subvocal.co. When asking for payment, use one domain.
- The site FAQ says accuracy "continues to improve" without giving a figure. Fix that too.

## Questions to expect

1. Why not whisper into a good microphone, or use camera lip reading?
2. How is the word error rate measured, and may I bring my own sentences?
3. Could someone use RF to read another person's silent speech?
4. What happens to deposits if you miss the date? Are they held separately?
5. Which patents cover silent-speech sensing, and are you clear of them?

*Note: a general search on RF silent-speech research returned a result containing Hacker News discussion of your launch. I did not open it, and ignored it.*
