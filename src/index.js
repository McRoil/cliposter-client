// src/lang.js
// All text in the app lives here.
// To add a new language: copy the 'en' block, translate every value, add it as a new key.

export const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    logo_sub: 'by McRoil',
    tagline: 'One clip. One liar. Figure it out.',
    language_toggle: 'language | שפה',

    // Avatar / home screen
    your_avatar: 'Your avatar',
    your_name: 'Your name',
    name_placeholder: 'Your name…',
    emoji_label: 'Emoji',
    color_label: 'Color',
    create_room: 'Create room',
    join_room: 'Join room',
    create_desc: 'Create a room and share the code or link with your friends.',
    creating: 'Creating…',
    joining: 'Joining…',
    room_code: 'Room code',
    code_placeholder: 'Enter 4-letter code…',
    enter_name_first: 'Enter your name first!',
    enter_code_first: 'Enter the room code!',
    connecting: 'Connecting to server…',

    // Lobby
    waiting_for_players: 'Waiting for players…',
    players: 'Players',
    copy_code: 'Copy code',
    copy_link: 'Copy invite link',
    choose_theme: 'Choose a theme',
    need_more_players: 'Need more players',
    select_theme_first: 'Select a theme first',
    start_game: 'Start game →',
    need_2_players: 'Need at least 2 players to start',
    host_label: 'Host',
    waiting_for_host: 'Waiting for the host to start the game…',

    // Playing (clip watching)
    watch_your_clip: 'Watch your clip — don\'t show anyone!',
    watched_button: 'I\'ve watched my clip ✓',
    remember_hint: 'Remember what you saw — you\'ll say one word about it in the discussion',
    waiting_for_others: 'Waiting for {n} more player{s}…',
    loading_clip: 'Your clip is loading…',

    // Discussion
    discussion_tagline: 'Begin the discussion!',
    discussion_instruction: 'Go around the group — each player says one word that relates to their clip.',
    starting_player: 'Starting player',
    goes_first: 'goes first',
    thats_you_start: 'That\'s you! You start 🎤',
    player_order: 'Player order',
    you_label: 'you',
    start_voting_btn: 'Everyone spoke — start voting →',
    waiting_for_host_vote: 'Waiting for the host to start voting…',

    // Voting
    voting_tagline: 'Who do you think is the impostor?',
    votes_cast: '{voted}/{total} votes cast',
    vote_for_impostor: 'Vote for the impostor',
    thats_you: 'That\'s you',
    voted_check: 'voted ✓',
    your_vote: 'your vote',
    tap_to_vote: 'Tap a player to vote for them as the impostor',
    waiting_for_votes: 'Waiting for everyone to vote… ({voted}/{total})',

    // Results
    impostor_caught: 'Impostor caught!',
    impostor_escaped: 'Impostor escaped!',
    correctly_identified: 'The group correctly identified {name}',
    tie_escaped: 'It was a tie — {name} slipped away',
    wrong_vote: '{voted} was voted out — {impostor} was the impostor',
    the_impostor: 'The impostor',
    you_were_impostor: 'You were the impostor!',
    vote_breakdown: 'Vote breakdown',
    votes_label: '{n} vote{s}',
    play_again: 'Play again',
    waiting_host_new_round: 'Waiting for host to start a new round…',
    impostor_label: 'IMPOSTOR',

    // Themes
    theme_mix: 'Mix',
    theme_mix_desc: 'Random clips from all themes',
  },

  he: {
    dir: 'rtl',
    logo_sub: 'מאת McRoil',
    tagline: 'קליפ אחד. שקרן אחד. תגלו מי.',
    language_toggle: 'language | שפה',

    // Avatar / home screen
    your_avatar: 'האווטאר שלך',
    your_name: 'השם שלך',
    name_placeholder: 'השם שלך…',
    emoji_label: 'אמוג\'י',
    color_label: 'צבע',
    create_room: 'צור חדר',
    join_room: 'הצטרף לחדר',
    create_desc: 'צור חדר ושתף את הקוד או הקישור עם החברים שלך.',
    creating: 'יוצר…',
    joining: 'מצטרף…',
    room_code: 'קוד חדר',
    code_placeholder: 'הכנס קוד בן 4 אותיות…',
    enter_name_first: '!קודם הכנס את השם שלך',
    enter_code_first: '!הכנס קוד חדר',
    connecting: '…מתחבר לשרת',

    // Lobby
    waiting_for_players: '…ממתין לשחקנים',
    players: 'שחקנים',
    copy_code: 'העתק קוד',
    copy_link: 'העתק קישור הזמנה',
    choose_theme: 'בחר נושא',
    need_more_players: 'צריך עוד שחקנים',
    select_theme_first: 'בחר נושא קודם',
    start_game: '← התחל משחק',
    need_2_players: 'צריך לפחות 2 שחקנים להתחלה',
    host_label: 'מנחה',
    waiting_for_host: '…ממתין שהמנחה יתחיל את המשחק',

    // Playing
    watch_your_clip: '!צפה בקליפ שלך — אל תראה לאף אחד',
    watched_button: 'צפיתי בקליפ שלי ✓',
    remember_hint: 'זכור מה ראית — תגיד מילה אחת על זה בדיון',
    waiting_for_others: '…ממתין לעוד {n} שחקנים',
    loading_clip: '…הקליפ שלך נטען',

    // Discussion
    discussion_tagline: '!התחילו את הדיון',
    discussion_instruction: 'עברו בתור — כל שחקן אומר מילה אחת שקשורה לקליפ שלו.',
    starting_player: 'שחקן פותח',
    goes_first: 'פותח ראשון',
    thats_you_start: '🎤 זה אתה! אתה מתחיל',
    player_order: 'סדר שחקנים',
    you_label: 'אתה',
    start_voting_btn: '← כולם דיברו — התחל הצבעה',
    waiting_for_host_vote: '…ממתין שהמנחה יתחיל הצבעה',

    // Voting
    voting_tagline: 'מי לדעתך הוא המתחזה?',
    votes_cast: '{voted}/{total} הצבעות',
    vote_for_impostor: 'הצבע על המתחזה',
    thats_you: 'זה אתה',
    voted_check: 'הצביע ✓',
    your_vote: 'ההצבעה שלך',
    tap_to_vote: 'לחץ על שחקן כדי להצביע עליו כמתחזה',
    waiting_for_votes: '…ממתין שכולם יצביעו ({voted}/{total})',

    // Results
    impostor_caught: '!המתחזה נתפס',
    impostor_escaped: '!המתחזה ברח',
    correctly_identified: 'הקבוצה זיהתה נכון את {name}',
    tie_escaped: 'הייתה תיקו — {name} נמלט',
    wrong_vote: 'הצביעו על {voted} — {impostor} היה המתחזה',
    the_impostor: 'המתחזה',
    you_were_impostor: '!אתה היית המתחזה',
    vote_breakdown: 'פירוט הצבעות',
    votes_label: '{n} הצבעות',
    play_again: 'שחק שוב',
    waiting_host_new_round: '…ממתין שהמנחה יתחיל סיבוב חדש',
    impostor_label: 'מתחזה',

    // Themes
    theme_mix: 'מיקס',
    theme_mix_desc: 'קליפים אקראיים מכל הנושאים',
  },
};

// Helper: replace {placeholders} in translation strings
export function t(str, vars = {}) {
  return Object.entries(vars).reduce(
    (s, [k, v]) => s.replace(`{${k}}`, v),
    str
  );
}
