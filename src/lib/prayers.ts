// Traditional prayers. Scripture quotations are from the Douay-Rheims
// (public domain); Rite of Penance texts are those printed in most parish
// examination guides, including the sources this app is based on.

export interface Prayer {
  id: string;
  title: string;
  source: string;
  text: string;
}

/** One is chosen at random to open each examination. */
export const OPENING_PRAYERS: Prayer[] = [
  {
    id: "veni-sancte",
    title: "Come, Holy Spirit",
    source: "Traditional",
    text: `Come, Holy Spirit, fill the hearts of Thy faithful and kindle in them the fire of Thy love.
Send forth Thy Spirit and they shall be created,
and Thou shalt renew the face of the earth.

Let us pray. O God, who by the light of the Holy Spirit didst instruct the hearts of the faithful, grant that by the same Holy Spirit we may be truly wise and ever enjoy His consolations. Through Christ our Lord. Amen.`,
  },
  {
    id: "holy-spirit-confession",
    title: "Prayer to the Holy Spirit before Confession",
    source: "Traditional",
    text: `O Holy Spirit, source of all light, Spirit of wisdom, of understanding, and of knowledge, come to my assistance and enable me to make a good confession.

Enlighten me, and help me now to know my sins as one day I shall be forced to recognize them before Thy judgment seat. Bring to my mind the evil which I have done and the good which I have neglected. Permit me not to be blinded by self-love.

Grant me, moreover, heartfelt sorrow for my transgressions, and the grace of a sincere confession, that I may be forgiven and restored to Thy friendship. Amen.`,
  },
  {
    id: "receive-my-confession",
    title: "Prayer before Confession",
    source: "Traditional",
    text: `Receive my confession, O most loving and gracious Lord Jesus Christ, only hope for the salvation of my soul. Grant to me true contrition of soul, so that day and night I may by penance make satisfaction for my many sins.

Savior of the world, O good Jesus, who gave Yourself to the death of the Cross to save sinners, look upon me, most wretched of all sinners; have pity on me, and give me the light to know my sins, true sorrow for them, and a firm purpose of never committing them again.

O gentle Virgin Mary, Immaculate Mother of Jesus, I implore you to obtain for me by your powerful intercession these graces. Amen.`,
  },
  {
    id: "dear-jesus",
    title: "A Child's Prayer before Confession",
    source: "Traditional",
    text: `Dear Jesus,
help me to make a good confession,
help me to find out my sins,
help me to be sorry for them,
help me to make up my mind not to sin again.
Have mercy on me, O Lord, and forgive me.
Mary, my mother, pray for me.`,
  },
  {
    id: "psalm-139",
    title: "Search Me, O God",
    source: "Psalm 139:23–24 (Douay-Rheims 138:23–24)",
    text: `Prove me, O God, and know my heart:
examine me, and know my paths.
And see if there be in me the way of iniquity:
and lead me in the eternal way.

Glory be to the Father, and to the Son, and to the Holy Spirit,
as it was in the beginning, is now, and ever shall be, world without end. Amen.`,
  },
  {
    id: "miserere",
    title: "Have Mercy on Me, O God",
    source: "Psalm 51:1–4 (Douay-Rheims 50:3–6)",
    text: `Have mercy on me, O God, according to Thy great mercy.
And according to the multitude of Thy tender mercies blot out my iniquity.
Wash me yet more from my iniquity, and cleanse me from my sin.
For I know my iniquity, and my sin is always before me.
To Thee only have I sinned, and have done evil before Thee.

Glory be to the Father, and to the Son, and to the Holy Spirit,
as it was in the beginning, is now, and ever shall be, world without end. Amen.`,
  },
  {
    id: "noverim-me",
    title: "That I May Know Myself",
    source: "After St. Augustine",
    text: `Lord Jesus, let me know myself and know Thee,
and desire nothing save only Thee.

O God, be merciful to me, a sinner. (Luke 18:13)

Lord Jesus Christ, Son of God, have mercy on me. Amen.`,
  },
];

/** One is chosen at random to close each examination; the same one is used in the script. */
export const ACTS_OF_CONTRITION: Prayer[] = [
  {
    id: "traditional",
    title: "Act of Contrition",
    source: "Traditional",
    text: `O my God, I am heartily sorry for having offended Thee, and I detest all my sins because I dread the loss of Heaven and the pains of hell; but most of all because they offend Thee, my God, who art all good and deserving of all my love.

I firmly resolve, with the help of Thy grace, to confess my sins, to do penance, and to amend my life. Amen.`,
  },
  {
    id: "traditional-occasions",
    title: "Act of Contrition",
    source: "Traditional",
    text: `O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love.

I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen.`,
  },
  {
    id: "rite-of-penance",
    title: "Act of Contrition",
    source: "Rite of Penance",
    text: `My God, I am sorry for my sins with all my heart.
In choosing to do wrong and failing to do good,
I have sinned against You whom I should love above all things.
I firmly intend, with Your help, to do penance,
to sin no more, and to avoid whatever leads me to sin.
Our Savior Jesus Christ suffered and died for us.
In His name, my God, have mercy. Amen.`,
  },
  {
    id: "prodigal-son",
    title: "Act of Contrition",
    source: "Rite of Penance",
    text: `Father of mercy, like the prodigal son I return to You and say:
"I have sinned against You and am no longer worthy to be called Your son."
Christ Jesus, Savior of the world, I pray with the repentant thief to whom You promised Paradise:
"Lord, remember me in Your kingdom."
Holy Spirit, fountain of love, I call on You with trust:
"Purify my heart, and help me to walk as a child of light." Amen.`,
  },
  {
    id: "lord-jesus-opened",
    title: "Act of Contrition",
    source: "Rite of Penance",
    text: `Lord Jesus, You opened the eyes of the blind, healed the sick, forgave the sinful woman, and after Peter's denial confirmed him in Your love.

Listen to my prayer: forgive all my sins, renew Your love in my heart, help me to live in perfect unity with my fellow Christians, that I may proclaim Your saving power to all the world. Amen.`,
  },
];

/** Said quietly while waiting for confession. */
export const BEFORE_CONFESSION: Prayer = OPENING_PRAYERS.find((p) => p.id === "dear-jesus")!;

export const THANKSGIVING: Prayer = {
  id: "psalm-103",
  title: "Thanksgiving after Confession",
  source: "Psalm 103:1–4 (Douay-Rheims 102:1–4)",
  text: `Bless the Lord, O my soul: and let all that is within me bless His holy name.
Bless the Lord, O my soul, and never forget all He hath done for thee.
Who forgiveth all thy iniquities: who healeth all thy diseases.
Who redeemeth thy life from destruction: who crowneth thee with mercy and compassion.`,
};

export function randomPrayer(list: Prayer[], avoid?: string): Prayer {
  const pool = list.length > 1 && avoid ? list.filter((p) => p.id !== avoid) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function prayerById(list: Prayer[], id: string): Prayer {
  return list.find((p) => p.id === id) ?? list[0];
}
