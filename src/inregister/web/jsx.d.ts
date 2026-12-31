// Written out by InRegisterAi from the definition. Do not edit. Change the definition and run generate again.
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

/** What every block element takes besides its own settings: the usual HTML attributes. */
type BlockElement<Own> = Own & Omit<DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>, keyof Own>;

interface BlockElements {
  /** A number or a sum of money, written the way the page's language writes it. */
  "ir-amount": BlockElement<{
    value: number | `${number}`;
    kind?: "number" | "money" | "percent";
    /** The three-letter code of the currency, such as EUR. Needed for money. */
    currency?: string;
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    align?: "start" | "center" | "end";
    numbers?: "tabular" | "proportional";
  }>;
  /** Tells a screen reader about a change it cannot see. */
  "ir-announce": BlockElement<{
    /** With polite, it waits for the screen reader to finish. With now, it cuts in. */
    urgency?: "polite" | "now";
    /** A part whose words it reads aloud in place of text, as @handle.name: a moment after it arrives, and again whenever they change. Give text or says, never both (IR170). */
    says?: string;
    /** The words to read aloud. They are read each time they change. Give text or says, never both (IR170). */
    text?: string;
  }>;
  /** A sound recording. */
  "ir-audio": BlockElement<{
    /** The address of the recording. A path on this site, or an https: address on a host in pictureHosts in inregister.json. */
    src: string;
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
  }>;
  /** A person's picture, or their initials. It takes no press of its own. For an avatar that is a button, or one that opens a menu such as an account menu, or a popover, put it in a card with emphasis bare, in a row beside a button with cover, emphasis text and iconalone, or a menu with trigger.cover: a press on the picture presses it. The button keeps a symbol beside the picture, and its label is its name. Do not use overlap, which draws the picture over the button. */
  "ir-avatar": BlockElement<{
    boxwidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    /** The address of the picture. A path on this site, or an https: address on a host in pictureHosts in inregister.json. Without it the initials are shown. */
    src?: string;
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    width?: "icon" | "avatar" | "thumb" | "card" | "full" | "logo" | "headshot";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    outline?: "none" | "faint" | "strong" | "tone";
    /** The person's name. Read aloud by screen readers. Required. */
    name: string;
    /** One or two letters to show when there is no picture. */
    initials?: string;
  }>;
  /** A short label that marks a status or a role. */
  "ir-badge": BlockElement<{
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    face?: "body" | "heading" | "code" | "display";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Draws the badge's edge dashed, such as for a draft. It is drawn at least as thick as the brand's rule, so a brand with no badge edge still shows the dashes. */
    dashed?: 'true' | 'false';
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    outline?: "none" | "faint" | "strong" | "tone";
    /** What the badge says. */
    label: string;
    /** What a screen reader says in place of the badge's letters, such as 'Sam starred this' for a round S. Needed for a badge of one letter (IR225). */
    spokenlabel?: string;
  }>;
  /** A bar that stays fixed to the top or the bottom of the page while the rest scrolls, such as a header or a row of actions. It is on the page's surface with a line, unless surface names another and edge is none. It sits above the page and below badges, drawers, dialogs and toasts. It tells the page how much room it takes, so a focused control is never hidden under it. A page may have one bar on each edge. With hug it is only as wide as what it holds, at the reading end, with no line: a help or source link, or one button, that stays at a corner of the screen while the page scrolls. Write stick bottom and hug, and put it last on the page, where it is also last to be read and tabbed to. On a page that may be shorter than the screen, put a spacer with size fill before it, so it is at the foot of the screen there too. It takes the bottom edge, so a page has one corner and no other bottom bar beside it. A window over the page covers it, and it is not printed. */
  "ir-bar": BlockElement<{
    /** Where a bar with hug stands along its edge: with stick it names a corner or the middle of the top or the bottom. Start and end follow the reading direction. The default is end. */
    at?: "end" | "center" | "start";
    offset?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    stick?: "top" | "bottom";
    hug?: 'true' | 'false';
    /** Nothing is drawn behind what the bar holds, so the page shows round it. Only with hug, and only for filled buttons: each brings its own surface, so it stays readable over anything that scrolls under it. */
    bare?: 'true' | 'false';
    /** Whether a rule divides the bar from the page. The default is line. */
    edge?: "line" | "none";
    surface?: "page" | "raised" | "overlay" | "inverse";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
  }>;
  /** Puts everything inside it in a named brand, so one page can show or switch more than one whole brand. It is never a way to restyle one part: a look for one use is a step on the block's own settings. */
  "ir-brand-section": BlockElement<{
    /** The id of the brand, as listed in inregister.json. */
    brand: string;
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
  }>;
  /** Shows that something is loading. */
  "ir-busy": BlockElement<{
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    size?: "tiny" | "small" | "regular" | "large" | "huge";
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
  }>;
  /** Starts an action when pressed. A search button with a key hint is a card with maxwidth holding a row of an icon, this button with cover, and a key, the card in a row with grow first when it is in a bar. A grey second button, or one filled in any colour but the action colour, is emphasis secondary with the brand's --button-secondary-surface, whose edge must be seen at 3 to 1, or emphasis quiet with --button-quiet-surface, which has no edge. A bell with a number is icon with iconframe, badgecount and badgelabel: the count sits over the corner of the icon. */
  "ir-button": BlockElement<{
    /** Puts it into the waiting state from outside, as while a file is being made or another part saves: a spinner, its width kept, and presses do nothing. A press that runs an action of its own waits by itself, with no setting. */
    waiting?: 'true' | 'false';
    /** What its value is sent under. With submits, the pair is sent when this button sends the form. Without, the value is sent with the form the button sits in, such as the choice picked from the list it opens. */
    name?: string;
    /** Makes this the button that puts every field of its form back to how it started. */
    resets?: 'true' | 'false';
    /** The name of the button on the page, for a button that shows only a value, such as the button of a sort menu. A field-label with the same "for" must stand with it: a screen reader says the label and then the button's words. */
    field?: string;
    /** Makes this the button that sends the form it sits in. */
    submits?: 'true' | 'false';
    /** What the button stands for. It is sent with its form under name, when it has one, and a tree that keeps which rows are chosen says it. Left out, a tree says the button's words. */
    value?: string;
    /** Lets a press anywhere on the card it sits in press it, as a link's cover does, such as a row of a list of chats with an avatar, two lines and a time. It also makes an avatar or a picture a button: put both in a card, the button after the picture in a row, not under it with overlap. The card's other controls are still pressed on their own. Draw it with emphasis text. */
    cover?: 'true' | 'false';
    density?: "compact" | "regular" | "roomy";
    emphasis?: "primary" | "secondary" | "quiet" | "danger" | "success" | "warning" | "text";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    outline?: "none" | "faint" | "strong" | "tone";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    face?: "body" | "heading" | "code" | "display";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    /** How the letters are drawn. Without it the button takes the brand's button case. The words stay as written for a screen reader. */
    case?: "none" | "upper" | "lower" | "title";
    /** An icon drawn beside the label, by name from the brand's icon set. It is hidden from a screen reader, which reads the label. */
    icon?: string;
    /** Which side of the label the icon is drawn on, or above it with top, as in a bar of icons with their names. Start is the default. An arrow at the end turns round in a language read right to left. */
    iconplace?: "start" | "end" | "top";
    /** Marks a step or task that is done: the brand's check symbol takes the place of an icon, and donelabel is said after the words. In a list with the steps look the check stands in place of the step's number. */
    done?: 'true' | 'false';
    /** With true and an icon, only the icon shows. The label stays as the name a screen reader says, so it is still required, and a button that opens something draws no arrow. Use it for a trigger, such as a popover's or a menu's, that shows only its icon. For a button on its own, give it an iconframe. */
    iconalone?: 'true' | 'false';
    /** Shows only the icon, in a frame of its own; the label stays as the name a screen reader says, and with no label nothing is drawn. square is at least the tap size each way with the second space step all round, as a close button is; with the text emphasis it is the bare symbol, with no fill and no edge, and under a pointer a wash of its own colour as strong as the brand's --symbol-hover-wash. padded is the tap height with room to the sides, as an icon button in a toolbar is, and less room at the compact density. Disabled, its reason is not drawn beside it: it is heard with the button, and shown in a box on focus, under a resting pointer or on a touch press. */
    iconframe?: "square" | "padded";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    /** Draws the product's own symbol for moving an item one place up or down a list, from the brand's set, so a block that moves items types no icon name. The reorder behaviour listens for it. Give icon or move, not both. */
    move?: "up" | "down";
    /** Draws the button at the brand's field height instead of its button height, so a button drawn as a field, such as the trigger of a select, stands at the height of the text fields beside it. Not for the text emphasis. */
    fieldheight?: 'true' | 'false';
    iconsize?: "tiny" | "small" | "regular" | "large" | "huge";
    icontone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** What the button's icon does when the card it sits in is hovered or something in it has focus. With nudge the icon slides a little toward the reading end, by the brand's nudge, and the words stay still. The move does not run for a person who asked for less motion. The default is none. */
    cardhover?: "none" | "nudge";
    /** How tall a text button is. Tap keeps the tap height. Words makes it only as tall as its words, which may be under 24px: WCAG 2.2 allows that only when a 24px circle round it touches no other target (2.5.8), and the WCAG gate measures that on every page. Only for the text emphasis, with no density and no tap. Tap is the default. */
    reach?: "tap" | "words";
    /** The control cannot be used. It stays in the Tab order and says why, in its reason: beside it, or for a button drawn as its icon alone, such as a pager's end arrow, in a box shown on focus, under a pointer or on a touch press. Not for a save under way: while the action a press runs is running, the button waits by itself. For a pager's arrows on the first and last page, use the pagination recipe with keepends, which needs no reason. */
    disabled?: 'true' | 'false';
    /** Draws a second button's edge dashed, in its edge colour, such as a button that adds another item. Only for the secondary emphasis. */
    dashed?: 'true' | 'false';
    /** Gives a text button the room round its words that the brand's buttons have, so a button drawn as a link lines up with the buttons beside it. Only for the text emphasis. */
    padded?: 'true' | 'false';
    /** A count shown in a badge after the words, such as how many columns are hidden. Give badgelabel with it: the button is heard as its words, the count and those words, such as "Columns, 2 hidden". With 0 nothing is shown. With iconframe it sits over the corner of the icon and covers a quarter of it at most. It looks as a badge does; badgetone gives the count alone a step of the washes, such as danger for a red count, so a status badge keeps the brand's look. */
    badgecount?: number | `${number}`;
    badgetone?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    tap?: "compact" | "roomy";
    controlsize?: "small" | "large";
    /** Marks a button that opens a box beside it, such as the panel of a popover. It is only as wide as its words, with a small arrow after them that turns over while the box is open. With maxwidth it is that wide, such as a search button of a set width in a bar, and the brand sets the width of each step. */
    expands?: 'true' | 'false';
    /** Whether a button that opens a box beside it draws the small arrow after its words. Show is the default. With none the button is as wide as its words only, and a screen reader still hears that it opens something and whether it is open. */
    arrow?: "show" | "none";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    shadow?: "none" | "low" | "raised" | "floating" | "top";
    /** Keeps the label on one line and keeps the button its own width, so a button beside a block that grows is not squeezed until its words break. Without it the words wrap when the room is short. */
    nowrap?: 'true' | 'false';
    /** Where the words sit across the button. Center is the default. Start sets them at the start, as the row of a list does. */
    align?: "center" | "start";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** How the hint is drawn. Words is quiet words, and key is a keyboard key. The default is words. */
    hintlook?: "words" | "key";
    /** Where the arrow of a button that opens a box stands: after its words, or at the far end, as a submenu's row in a menu. The default is after its words. */
    arrowplace?: "words" | "end";
    /** The icon drawn as the arrow of a button that opens a box, by name from the brand's icon set, in place of the brand's down symbol. Only with expands. Use it where a library draws its own arrow, such as a filled triangle. */
    arrowicon?: string;
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** What the button says. */
    label: string;
    /** What a screen reader says after the words of a done button, such as "Done". */
    donelabel?: string;
    /** What a screen reader hears after the count, such as 'hidden'. */
    badgelabel?: string;
    /** Words at the far end of the button, such as a shortcut or what a menu row leads to. They are part of its name. */
    hint?: string;
    /** Why the control is disabled. Read out with it, and shown beside it, or on focus, hover or a touch press when only its icon is drawn. */
    reason?: string;
    onpress?: (event: CustomEvent<Record<string, unknown>>) => void;
  }>;
  /** A framed surface that holds other blocks, named as a group when it has a label. A row of a list pressed as a whole, such as a chat with an avatar, two lines and a time, is a card holding those blocks and a link or a button set to cover. It is the group its parts react to: a link or an icon in it set with cardhover reacts when the card is hovered or something in it has focus. paddingstart is room above what is inside and paddingend room below it; the sides are paddinginline. round gives one card a corner of its own, in place of the one the brand gives every card. */
  "ir-card": BlockElement<{
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    boxwidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    boxheight?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    /** How the card is framed. Normal is the brand's card. Picked marks the one chosen. Plain and dashed sit on the page's surface. Overlay is the overlay's edge and surface, as wide as the brand's --popover-width and no wider than its --overlay-width-max, for a panel that opens over the page. Menu is the same edge and surface for a menu's list: as wide as its longest row, never under the brand's --menu-width-min. Tip is a tooltip's note: the brand's --tip-surface, with --tip-text as the colour of the words inside, little room round them, and no edge. A tip wraps at the brand's --tip-width-max. Bare has no frame, surface or room of its own, for a card that only names what it holds, such as rows that are loading. Raised is the raised surface with no edge, shadow or corners, such as a bar across the top of a page. With padding 0 a card clips what it holds to its corners, except a bare one with no shadow and no react. The default is normal. */
    emphasis?: "normal" | "picked" | "plain" | "dashed" | "overlay" | "menu" | "tip" | "bare" | "raised";
    /** Marks the card as the one the person chose. */
    picked?: 'true' | 'false';
    /** How the card answers a pointer and the keyboard. With lift, hovered or with focus inside it, its edge and shadow change and it rises, and pressed it settles, all from the brand's card hover settings. It does not move for a person who asked for less motion. Use it on a card that holds a link set to cover, so the whole card is one press target. The default is none. */
    react?: "none" | "lift";
    /** Makes the card a message in the page: a thin edge, and a wider one down its start side in the tone's colour, a brand setting, in place of its emphasis. Put something in it that says the tone too, such as an icon with the same tone and the tone in words, so it never rests on colour alone. The default is none. */
    tone?: "none" | "info" | "success" | "warning" | "danger";
    /** A part inside the card that names it, as @handle.name, such as its headline. The card is then a named group, which a screen reader finds as one thing. */
    labelledby?: string;
    /** What a screen reader takes the card as, named as a card is, by label or labelledby. Article: one record in a list a person can step through. Status: a named area that says how something stands, such as one holding placeholder rows, with a label such as "Loading books"; it needs a name. Left out, a named card is a group. */
    kind?: "article" | "status";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingstart?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingend?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    shadow?: "none" | "low" | "raised" | "floating" | "top" | `${string} ${string}`;
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5" | `${string} ${string}`;
    /** Names the card as a group a screen reader says, such as the panel a popover opens. Leave it out for a card that is only a framed surface. */
    label?: string;
  }>;
  /** One yes or no. With tone its ticked box is filled in that colour. */
  "ir-checkbox": BlockElement<{
    /** It cannot be changed, and says so. It is drawn as usual, stays in the Tab order and is sent with its form. */
    readonly?: 'true' | 'false';
    /** The name the value is sent under. */
    name: string;
    /** What is sent when it is ticked. */
    value?: string;
    /** Whether it starts ticked. */
    checked?: 'true' | 'false';
    /** Shows the in-between state, such as a select-all box when only some of its boxes are ticked. It is the input's own indeterminate state, so a screen reader says "mixed". The first press settles it. */
    mixed?: 'true' | 'false';
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field?: string;
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    controlsize?: "small" | "large";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Draws the box from the brand's settings (its line, surface, action colour and corner radius) instead of the browser's own box. The default is the browser's. */
    drawn?: 'true' | 'false';
    /** Where the control sits. With end the label comes first and the control is at the end of the whole line, as in a list of settings. A field-hint with the same "for", placed after it, is the line of help under the label. The default is start. */
    controlplace?: "start" | "end";
    /** An icon before the words of the label, by name from the brand's icon set, such as a phone beside "Text message". It is hidden from a screen reader, which reads the words. */
    icon?: string;
    /** The label is read aloud and not drawn, so only the box shows, as the box that picks a row of a data grid. It still names the box for a screen reader, and the box keeps its tap size. */
    labelunseen?: 'true' | 'false';
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** Names the checkbox. Pressing the words ticks it too. */
    label: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: boolean }>) => void;
  }>;
  /** Shows a piece of code or a file's contents exactly as written. */
  "ir-code-sample": BlockElement<{
    /** The code to show. Line breaks and spaces are kept. */
    code: string;
  }>;
  /** Pick a colour. It uses the browser's own colour control. */
  "ir-colour-field": BlockElement<{
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** A colour such as #336699. */
    value?: string;
    tap?: "compact" | "roomy";
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** Lays blocks out in columns: equal ones, a set number at each of Tailwind's breakpoints or as many as the space allows, or two side by side in a set proportion, or a side column of a set width beside the rest, from a screen size it names, one of which may stay in view while the other scrolls. Its widest and its space may be steps that change with the screen. */
  "ir-columns": BlockElement<{
    /** How wide a column must be before another fits beside it. With full, every block takes the whole width. */
    min?: "regular" | "wide" | "full";
    /** How many columns, written the Tailwind way. Follows the screen ("1 md:2 xl:3"), the nearest container ("1 @md:2"), or a container named in the page or a composite ("1 @3xl/page:2"). Without it, as many as fit. */
    columns?: string;
    /** Two columns side by side in this proportion, from the screen size split names (md when it is left out), and one column below it. 1:3 is a quarter beside three quarters, and 1:4 a fifth beside four fifths. 2:1 is a wide part beside a narrow one, and with split it says from which width. 3:9, 4:8, 5:7, 6:6, 7:5, 8:4 and 9:3 are true spans of a twelve column grid: a span holds the gaps inside it, so 8:4 is 8 and 4 of 12 columns at any gap. Its wide part is a third of the gap wider than in 2:1, which shares the room less the one gap. 3:4 and 4:3 are of seven. side:rest is a side column of a set width, the brand's --side-column-width, such as 20rem (its side bar's width unless it says), beside one that takes the rest, such as a settings menu beside a form. rest:side puts the side column at the end. sidewidth, a step of the maxwidth scale but full, is how wide the side column is in place of --side-column-width. With proportions, min and columns are not used. */
    proportions?: "1:1" | "1:2" | "1:3" | "1:4" | "2:1" | "3:1" | "4:1" | "3:9" | "4:8" | "5:7" | "6:6" | "7:5" | "8:4" | "9:3" | "3:4" | "4:3" | "side:rest" | "rest:side";
    sidewidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** With proportions, the screen size from which the two columns sit side by side, one of Tailwind's breakpoints. Below it they are one column. The default is md. */
    split?: "sm" | "md" | "lg" | "xl" | "2xl";
    frame?: "narrow" | "regular" | "wide" | "wider";
    /** With proportions, the column that stays in view while the other scrolls past it, below any sticky bar at the top. Only while the columns sit side by side. The default is none. */
    stick?: "none" | "first" | "last";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    gapinline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    gapblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
  }>;
  /** Holds what is inside to a set width, centred: stepping up at Tailwind's breakpoints like Tailwind's container, or to a step of the brand's frame scale, the width a design measures. Its padding may change with the screen. */
  "ir-container": BlockElement<{
    /** The widest it grows: the width of one of Tailwind's breakpoints, or the full width. */
    max?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
    /** How it grows toward max. With step it jumps to the width of each of Tailwind's breakpoints as the screen passes it, like Tailwind's container. With fill it takes the whole width it is given, up to max, such as a page capped at 2xl. The default is step. */
    widen?: "step" | "fill";
    frame?: "narrow" | "regular" | "wide" | "wider";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
  }>;
  /** A field for one date. It is the first choice for a date in a form: the browser's own control, where a person types the day, the month and the year each in its own part, or opens the picker their device shows. For a start and an end, use the date-range recipe. To pick from days where some are closed, use the calendar recipe. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-date-field": BlockElement<{
    /** Where the field's own label sits. Above is the default. Inside draws it as a floating label in the field's box, which lifts onto the border while the field has focus or something in it. Raised keeps it on the border. It needs the label words. */
    labelplace?: "above" | "inside" | "raised";
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** A date such as 2026-12-07. */
    value?: string;
    min?: string;
    max?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. */
    look?: "outlined" | "filled" | "underlined";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** Names the field, drawn by the field itself, where labelplace says. Left out, name it with a field-label. */
    label?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** A date or time, written the way the page's language writes it, with the month in full. For a short form, such as "25 Dec 2026", "Dec 25" or "3:40 PM", show words with the date, day-month or time formatter; for "2 hours ago" the relative-time formatter. For a month and its year as words, such as a heading, use the month formatter. */
  "ir-date-time": BlockElement<{
    /** The moment in the standard form, such as 2026-12-07 or 2026-12-07T09:30:00Z. */
    value: string;
    /** What is written: the date, the time or both, or the month and its year, as over a calendar. The default is date. */
    show?: "date" | "time" | "both" | "month";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    align?: "start" | "center" | "end";
    clamp?: "1" | "2" | "3" | "4" | "5" | "6";
    /** Cuts the words at one line, with an ellipsis. The same as clamp 1. */
    truncate?: 'true' | 'false';
    numbers?: "tabular" | "proportional";
  }>;
  /** The days of one month, or two, to pick one day, a first and a last, or several. It is a part, not a whole control: it has no buttons to change the month, so use the calendar recipe, or date-range for a start and an end in a form. For one date in a form, use date-field. */
  "ir-day-grid": BlockElement<{
    /** The month shown, such as 2026-12. Bind it to a value that the buttons beside the grid change, since the grid has none. Empty, it shows the month of the picked day, or of today. */
    month: string;
    /** What a person picks: one day, the default, a first and a last day, or several separate days. */
    pick?: "one" | "range" | "several";
    /** The days picked with pick: several, such as ["2026-12-07", "2026-12-09"]. */
    days?: string;
    /** The day picked, or the first day of a range, such as 2026-12-07. */
    start?: string;
    /** The last day of a range, such as 2026-12-14. */
    end?: string;
    /** The first day that can be picked. The days before it cannot be reached. */
    min?: string;
    /** The last day that can be picked. The days after it cannot be reached. */
    max?: string;
    /** Days that cannot be picked, each with why. A person can move to one and is told the reason. A range never passes over one. */
    unavailable?: string;
    /** The day a week starts on. Left out, the page's language and region decide. */
    firstday?: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
    /** How the days of the week head the columns: short, the default, or one letter. A screen reader hears the whole name. */
    weekdaynames?: "short" | "narrow";
    /** The empty places show the days of the months either side, drawn quieter. They can be picked, and the grid moves to their month. */
    outside?: 'true' | 'false';
    /** The days of the weekend, as the page's language and region have it, take the brand's --day-weekend-surface. */
    weekends?: 'true' | 'false';
    /** A first column gives each week's ISO 8601 number. */
    weeknumbers?: 'true' | 'false';
    /** How many months are shown side by side, 1 by default. They stack where there is no room. */
    months?: "1" | "2";
    /** No day can be picked. The grid stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    /** The days picked are shown and read, and cannot be changed. The keys still move. */
    readonly?: 'true' | 'false';
    tap?: "compact" | "roomy";
    /** What a screen reader says for the column of week numbers, such as "Week". Needed with weeknumbers. */
    weekheading?: string;
    /** Why the grid is disabled. Shown under it and read out with it. */
    reason?: string;
    /** What to do first in a range, such as "Pick the first day". Shown under the days. Needed with pick: range. */
    startprompt?: string;
    /** What to do next in a range, such as "Pick the last day". Shown under the days and read out after the first press. Needed with pick: range. */
    endprompt?: string;
    onchange?: (event: CustomEvent<{ start: string; end: string; days: string[] }>) => void;
    onmonth?: (event: CustomEvent<{ month: string; previous: string; next: string; year: string; monthofyear: string }>) => void;
  }>;
  /** Words that open to show more. The browser's own details and summary, so it works with the keyboard and a screen reader and needs no script. How it looks (its words, its room, its arrow and which way it points, and whether a stack of them is raised) is the brand's, in the --disclosure-* settings. For an arrow that points right while closed and down while open, the brand sets --disclosure-arrow-turn to -90deg and --disclosure-arrow-open-turn to 0deg. */
  "ir-disclosure": BlockElement<{
    /** Whether it is open. The page can change it at any time, and the person opening or closing it sets it too; that is raised as change. */
    open?: 'true' | 'false';
    /** Disclosures with the same group open one at a time. It is the browser's own name for a details element. */
    group?: string;
    /** An icon drawn before the words, by name from the brand's icon set, such as the symbol of a section in a side bar. It is hidden from a screen reader, which reads the words. The arrow stays at the end. */
    icon?: string;
    /** It cannot be opened or closed. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    /** Puts the words in a heading of this rank, so a person moving by headings finds each part. It is then a button that says whether it is open, as the accordion pattern does. Choose the rank that fits the page's outline. */
    rank?: "2" | "3" | "4";
    tap?: "compact" | "roomy";
    /** What is pressed to open or close it. Required, because nothing else names the control. */
    summary: string;
    /** A second line under the words, small and muted, such as what is inside. It is part of the control's name. */
    description?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ open: boolean }>) => void;
  }>;
  /** A line between two sections. It runs the full width unless given a length. Inside a row set to grow it, it fills the rest of the row, such as the space after a title. A solid or dashed line is the brand's line colour, or a step of the brand's tones when given one, such as a coloured rule under a title. For words in the middle of a line, such as "or continue with", place a divider, a text and a divider in a row with grow ends and narrow keep. With direction down it runs from top to bottom, such as the line between two markers of a timeline or between two parts of a row. */
  "ir-divider": BlockElement<{
    length?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** How the line is drawn. Dashed is a solid line cut into dashes. Solid is the brand's line colour, or the tone when one is given. Gradient blends from the brand's rule gradient start colour to its end colour, and turns round in a language that reads the other way, and takes no tone. The default is solid. */
    line?: "solid" | "dashed" | "gradient";
    /** Which way the line runs. Across is the default. Down runs from top to bottom: in a row with align stretch it is as tall as the row, and in a stack it takes the height left, in the middle. A screen reader skips a line that runs down, since what is beside it says what it parts. */
    direction?: "across" | "down";
  }>;
  /** Says what is wrong with a field. It is read out with the field, and marks the field as not valid. It has a live role, so an error that appears after the page has loaded is spoken. Where a constraint refuses its field, it shows that constraint's words, so it needs no text of its own. */
  "ir-field-error": BlockElement<{
    /** The "field" setting of the field this belongs to. */
    for: string;
    /** What is wrong. Left out, it shows only what a constraint on its field says. */
    text?: string;
  }>;
  /** A set of fields that belong together, with a title. */
  "ir-field-group": BlockElement<{
    /** The name of the set on the page. A field-hint or field-error with the same "for" is the whole set's, and an error marks every field in it as not valid. */
    field?: string;
    /** The set's title takes the brand's required mark, and one of its radios must be chosen. A checkbox says its own required. */
    required?: 'true' | 'false';
    /** How the set is drawn. Framed, the default, has a frame and room inside it. Bare has neither, and its title is small and muted, the first space step over its fields, as a group in a filter panel. The words are still the legend of a fieldset. */
    look?: "framed" | "bare";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** The title of the set. Read aloud before each field in it. */
    legend: string;
  }>;
  /** A line of help under a field. It is read out with the field. */
  "ir-field-hint": BlockElement<{
    /** The "field" setting of the field this belongs to. */
    for: string;
    /** The help. */
    text: string;
  }>;
  /** Names a field. Read aloud by screen readers. */
  "ir-field-label": BlockElement<{
    /** The "field" setting of the field this belongs to. */
    for: string;
    /** The field it names must be filled in, so the brand's required mark is drawn after the words (--required-mark). Set it with required on the field: the field is what a screen reader hears it from. */
    required?: 'true' | 'false';
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    align?: "start" | "center" | "end";
    /** The words are read aloud by a screen reader and not drawn, for a control that a person knows by its look, such as an icon or a slider with nothing beside it. The words are still required. */
    unseen?: 'true' | 'false';
    /** The name of the field. */
    text: string;
  }>;
  /** A picture or chart with its caption. */
  "ir-figure": BlockElement<{
    /** The caption. */
    caption: string;
  }>;
  /** Choose a file to send. It uses the browser's own file control. With drawn set to button it is a button with your words in place of the browser's field, such as Upload a picture, the chosen file's name after it. */
  "ir-file-field": BlockElement<{
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** The kinds of file allowed, such as image/* or .pdf. */
    accept?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** Several files may be chosen at once. A call takes them all where it takes a list of files. The upload-list recipe shows each one, with a button that takes it out. */
    multiple?: 'true' | 'false';
    /** A whole folder is chosen, and every file in it is sent. The browser asks the person first. Not every phone can. */
    folder?: 'true' | 'false';
    /** Where a device has a camera, it is opened to take the picture or the video: the camera that faces the person, or the one that faces away. Elsewhere the usual chooser opens. Say what kind in accept, such as image/*. */
    capture?: "front" | "back";
    /** No file can be chosen. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    /** How it is drawn. Field, the default, is the browser's own file control. Button draws a button with the button words in its place. It still is the file control, so a press, Enter and Space open the chooser. */
    drawn?: "field" | "button";
    emphasis?: "primary" | "secondary" | "quiet" | "danger" | "success" | "warning" | "text";
    /** An icon on the button, before its words, by name from the brand's icon set. It is hidden from a screen reader. Only with drawn set to button. */
    icon?: string;
    /** With an icon, only the icon shows, such as a paperclip to attach a file. The button words stay required: they are the control's name. */
    iconalone?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** What the button says, with drawn set to button. It names the control, after a field label when there is one. */
    button?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** A small picture of a file a person has chosen in a file field, before it is sent. It reads the file from the field on the page, so no file and no address is kept in state. A file that is not a picture draws nothing. The upload-list recipe shows one beside each name. */
  "ir-file-preview": BlockElement<{
    /** The name of the file field on the page, as its own "field" says. */
    from: string;
    /** The place of the file among those chosen, counted from 0. */
    at: number | `${number}`;
    /** A key for that file, so the picture is drawn again when another file takes its place. */
    of?: string;
  }>;
  /** Gathers fields and sends them. Pressing Enter in a field sends it. It checks its fields first: a required field left empty, or an email that is not one, holds the send and the browser says why, so submit is raised only for a form that passes. A rule across fields or one the backend shares is a constraint: the action names it in "must" (find "validate a field"). One button with submits is enough to save, and on submit may also set a value or close a window. Never two Save buttons swapped by when, and never a button disabled until the form is valid: it stays on, and a press says what is missing. */
  "ir-form": BlockElement<{
    /** The name of this form, its own on the page, so that controls elsewhere can belong to it with the join-form behaviour. */
    name?: string;
    onsubmit?: (event: CustomEvent<Record<string, unknown>>) => void;
    onreset?: (event: CustomEvent<Record<string, unknown>>) => void;
  }>;
  /** A heading. Rank 1 is the page's own title, and a page has exactly one. The other ranks are for sections. The rank is where it sits in the outline; size, leading and the other looks are how it is drawn, so any rank can wear any step. With an icon, the icon is drawn before its words, in the same tone, and hidden from a screen reader. */
  "ir-heading": BlockElement<{
    rank?: "1" | "2" | "3" | "4";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    /** How the letters are drawn. Without it the heading takes its rank's case from the brand. The words stay as written for a screen reader. */
    case?: "none" | "upper" | "lower" | "title";
    align?: "start" | "center" | "end" | `${string} ${string}`;
    icon?: string;
    /** The heading is read aloud by a screen reader and not drawn, such as the title of a navigation drawer that a person knows by its look. It keeps its place in the outline, and its words are still required. */
    unseen?: 'true' | 'false';
    /** The words of the heading. */
    text: string;
  }>;
  /** Marks words as found or important. */
  "ir-highlight": BlockElement<{
    /** The words to mark. */
    text: string;
  }>;
  /** A small symbol, drawn in one colour. For a symbol in several colours, such as a flag or a logo in its own colours, use the image atom at width icon. */
  "ir-icon": BlockElement<{
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    name?: string;
    /** Draws the symbol in the colour of a message's tone, a brand setting. With no name it draws the tone's own symbol, so a tone never rests on colour alone. Left out, or none, the symbol is in the colour of the words around it, and a name is needed (IR173). */
    tone?: "none" | "info" | "success" | "warning" | "danger";
    iconsize?: "tiny" | "small" | "regular" | "large" | "huge";
    icontone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** Draws the symbol in a soft square or circle, in the brand's avatar shape. For a symbol that leads a message, a figure or an empty page. wash fills it with a tint or, with solid, one flat fill of the action colour (action follows the brand's action wash, which may run to a second colour), fill with a full data colour, and the frame's size is the brand's --icon-frame-size. */
    framed?: 'true' | 'false';
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** What the icon does when the card it sits in is hovered or something in it has focus. With nudge it slides a little toward the reading end, by the brand's nudge, as an arrow does. With action it takes the action colour. The move does not run for a person who asked for less motion. The default is none. */
    cardhover?: "none" | "nudge" | "action";
    /** What a screen reader says. Give it when the icon carries meaning. Without it the icon is hidden from screen readers. */
    label?: string;
  }>;
  /** A registered picture or logo, drawn by its name, or a picture whose address and alt text come from content or from a call's answer: a path on this site such as /assets/product-1.webp, or an https: address on a host the definition lists. The registry holds a registered picture's file, size, alt text and a picture for each brand that has its own. It keeps the file's own colours, so a symbol in several colours, such as a flag or a company's logo, is a registered image drawn at width icon, in place of an icon, which takes one colour. A real colour that comes from data, such as a product's, is a small round picture of it (round full, width icon or avatar) with the colour's name as its alt text. A picture may sit on a backing, one of the brand's surfaces, with room round it, so a dark logo can be read on a dark card. It may be cut to a height and placed in its box. It draws no link of its own: a picture that opens its full size is the linked-image recipe, an outside-link holding an image. */
  "ir-image": BlockElement<{
    boxwidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    boxheight?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    name?: string;
    /** A picture from content or from a call's answer, bound whole with $bind and never typed in (0031, 0048): a composition takes it as one setting, "photo": "picture", and writes "@props.photo", never its src and alt one by one. Its address is a path on this site that starts with one /, or https: on a host in pictureHosts in inregister.json. Its alt text is required. Give either name or picture, not both. */
    picture?: string;
    fit?: "cover" | "contain";
    ratio?: "square" | "wide" | "classic" | "tall" | "portrait" | "logo";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    width?: "icon" | "avatar" | "thumb" | "card" | "full" | "logo" | "headshot";
    maxheight?: "short" | "regular" | "tall";
    /** Where the picture sits in its box. A picture with a ratio, a width or a height cap is placed inside its frame, such as top for a screenshot cut from the top. A picture that keeps its own shape moves to the start, middle or end of its line, such as end for a logo in a corner. Start and end follow the reading direction. */
    place?: "center" | "top" | "bottom" | "start" | "end" | "top-start" | "top-end" | "bottom-start" | "bottom-end";
    ring?: "none" | "thin" | "thick";
    glow?: "none" | "soft" | "strong";
    backing?: "page" | "raised" | "overlay" | "inverse";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** With true a press on the picture raises press, and the pointer shows it enlarges, as a picture that opens a full view does. A pointer alone can press it: put a button beside it that does the same, for the keyboard and a screen reader. */
    presses?: 'true' | 'false';
    /** Whether the picture's file may load yet. Left out, it loads at once. False holds the file back, so a picture in a window that is shut neither loads nor keeps the page waiting; once true it loads, and stays loaded. Bind it to whether its part is shown, such as "@open.view". */
    loads?: 'true' | 'false';
    /** With true the whole picture is drawn at its own size, never cropped, and never wider than its place, and never taller than the screen less the room a window leaves round it and one row of buttons above it, such as a picture in a full view. */
    fitscreen?: 'true' | 'false';
    onpress?: (event: CustomEvent<Record<string, unknown>>) => void;
    onload?: (event: CustomEvent<Record<string, unknown>>) => void;
    onerror?: (event: CustomEvent<Record<string, unknown>>) => void;
  }>;
  /** A word or two of code inside a sentence. */
  "ir-inline-code": BlockElement<{
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    /** The code to show. */
    code: string;
  }>;
  /** A keyboard key, such as Enter. */
  "ir-key": BlockElement<{
    /** What is written on the key. */
    label: string;
  }>;
  /** Draws blocks on top of each other in one place, such as a Sale badge on the corner of a product photo (the image in fill, a badge in top-start, with hug and inset), a status dot on an avatar (bottom-end) or an edit button on a cover photo. Each slot puts what is in it at one spot: fill, top-start, top, top-end, start, center, end, bottom-start, bottom or bottom-end. Start and end follow the reading direction. Later slots are drawn on top of earlier ones. It may be as wide as what it holds or as a step of the media scale, never wider than its place, so what sits at a corner sits on the corner of a picture, and what sits at a spot other than fill may stand back from the edge by a step of the space scale. A picture in fill with fit cover, and no ratio or maxheight, is as tall as the layer when something else in it is taller, such as a screen-high stack. For words over a picture, such as a hero image or a picture card, put the picture first and over it a stack with wash scrim, push last-down and padding, holding the words: the scrim keeps them readable over any picture. For a caption bar the width of the picture, put that stack in bottom and give stretch. */
  "ir-layer": BlockElement<{
    /** With true it is as wide as what it holds, not the whole width of its place, so what sits at a corner sits on the corner of what it holds, such as a button on a picture. A width step, when one is given, wins over it, so a composition may hand on a width that is sometimes left out. */
    hug?: 'true' | 'false';
    width?: "icon" | "avatar" | "thumb" | "card" | "full" | "logo" | "headshot";
    inset?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** With true what is in the top or the bottom slot takes the whole width, such as a caption bar along the foot of a picture or a bar along its head, standing back by inset. Left out, it is as wide as its words. It does nothing for the other slots. */
    stretch?: 'true' | 'false';
    /** A block at a corner is moved so its middle sits on the corner of what it marks, as a count sits on the corner of an icon, instead of sitting inside the corner. */
    overhang?: 'true' | 'false';
  }>;
  /** Goes to another page. */
  "ir-link": BlockElement<{
    /** The route of the page to go to. */
    to: string;
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** The link covers the card it sits in, so a press anywhere on the card follows it. Other controls in the card can still be pressed on their own. Give a card one link set to cover at most. With cardhover set to nudge the link still moves, and the whole card stays pressable. */
    cover?: 'true' | 'false';
    /** What the link does when the card it sits in is hovered or something in it has focus. With nudge it slides a little toward the reading end, by the brand's nudge. With action its words take the action colour. The move does not run for a person who asked for less motion. The default is none. */
    cardhover?: "none" | "nudge" | "action";
    /** Where the link opens. Here, the default, is this window. New is a new window or tab: the link carries rel noopener noreferrer, a screen reader hears the newwindowlabel words after its name, and a block that shows icons draws the brand's new window symbol after its words. It needs newwindowlabel. */
    opens?: "here" | "new";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    /** How the letters are drawn. The words stay as written for a screen reader. */
    case?: "none" | "upper" | "lower" | "title";
    /** An icon drawn beside the label, by name from the brand's icon set. It is hidden from a screen reader, which reads the label. */
    icon?: string;
    /** Which side of the label the icon is drawn on, or above it with top, as in a bar of icons with their names. Start is the default. An arrow at the end turns round in a language read right to left. */
    iconplace?: "start" | "end" | "top";
    /** With true and an icon, only the icon shows, such as in a narrow side bar. The label stays as the name a screen reader says, so it is still required. */
    iconalone?: 'true' | 'false';
    /** The icon drawn in place of icon while the link is the current one (aria-current), by name from the brand's icon set, such as the filled form of the same symbol. Give it with icon. */
    currenticon?: string;
    /** A count shown in a badge at the end of the link, or right after its words as badgeplace says, such as unread messages beside an item of a side navigation. Give badgelabel with it: the link is heard as its words, the count and those words, such as "Inbox 3 unread". With 0 nothing is shown. */
    badgecount?: number | `${number}`;
    /** Where the count sits: at the end of the line, as in a side navigation, or right after the words. The default is end. */
    badgeplace?: "end" | "words";
    badgetone?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    tap?: "compact" | "roomy";
    /** How tall the link is. Tap keeps the tap height. Words makes it only as tall as its words, such as a name in a long table whose rows should not grow. That may be under 24px: WCAG 2.2 allows it only when a 24px circle round it touches no other target (2.5.8), and the WCAG gate measures that on every page. Tap is the default. */
    reach?: "tap" | "words";
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** What the link says. */
    label: string;
    /** What a screen reader hears after the count, such as 'unread'. */
    badgelabel?: string;
    /** Read out when it opens a new window. */
    newwindowlabel?: string;
    onnavigate?: (event: CustomEvent<{ to: string }>) => void;
  }>;
  /** A list of items: bulleted, numbered, bare, or inline, where the items run on in one line with a separator between them and none after the last. The separator is in the muted colour, or a step of the brand's tones. With the trail look it is a trail of links back up from a page, and with the pages look the links to the pages of a long list. With a tap step, everything a person presses in it is at least that size. For the steps of a task a person presses, use the step-marker recipe, and for a long list an API pages, the paged-list recipe. */
  "ir-list": BlockElement<{
    /** How the items are drawn: one under another with a bullet, with a number or with nothing, or inline, in one line that wraps, with the separator between them. The default is bullets. */
    kind?: "bullets" | "numbered" | "bare" | "inline";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    markertone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    separatortone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    /** A look for the blocks placed in it, from a closed list (0055). With trail it is the way back up from a page: the items run on in one line, small and muted, the page being shown darker, with the brand's next symbol between two items, or the words of separator when the use gives them, which a screen reader skips. With pages it is links to the pages of a long list: square ghost links in one line that wraps, the page being shown with an edge in the text colour and semibold, a first link that is not a number with the brand's back symbol before its words and a last one with the next symbol after them. With steps it is the steps of a task, and every item is a button: one line that wraps with a short line between two steps, each button saying its number in a ring before its words, the ring of the current step filled, and a button told it is done showing the check in place of its number. Every value is a brand setting. The default is none. */
    look?: "none" | "trail" | "pages" | "steps";
    /** With the pages look, what a link to the page before or after shows. With icon-only only its symbol is seen, and with icon-only-narrow only below the small screen size. Its words are still required and a screen reader still reads them, so the link keeps its name. Words is the default. */
    edges?: "words" | "icon-only" | "icon-only-narrow";
    tap?: "compact" | "roomy";
    /** A part that names the list, as @handle.name, such as the heading over a group of links. A screen reader says that name with the list. */
    labelledby?: string;
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** With kind inline or the trail look, what is shown between two items, such as a middle dot or a slash. With the trail look it takes the place of the brand's next symbol. It is never shown after the last item, and a screen reader does not say it: the list says how many items it has. */
    separator?: string;
  }>;
  /** Lays out blocks of different heights in columns, each column packed close with no gaps, like a wall of bricks. */
  "ir-masonry": BlockElement<{
    /** How many columns, written the Tailwind way. Follows the screen ("1 md:2 xl:3"), the nearest container ("1 @md:2"), or a container named in the page or a composite ("1 @3xl/page:2"). */
    columns: string;
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Where the next block goes: in the column that ends highest, or in the next column along. */
    fill?: "shortest" | "in-turn";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
  }>;
  /** A reading within a known range, such as storage used. */
  "ir-meter": BlockElement<{
    value: number | `${number}`;
    min?: number | `${number}`;
    max?: number | `${number}`;
    /** Below this the reading counts as low. */
    low?: number | `${number}`;
    /** Above this the reading counts as high. */
    high?: number | `${number}`;
    /** The best reading. */
    optimum?: number | `${number}`;
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** A straight bar, the default, a whole ring, or an arc over the top half. The line's thickness is the brand setting --meter-height. */
    look?: "bar" | "ring" | "arc";
    width?: "icon" | "avatar" | "thumb" | "card" | "full" | "logo" | "headshot";
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
    /** Shown in the middle of a ring or an arc, such as the value written out. It is also what a screen reader says for the value. */
    words?: string;
  }>;
  /** A field for a number. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-number-field": BlockElement<{
    /** Where the field's own label sits. Above is the default. Inside draws it as a floating label in the field's box, which lifts onto the border while the field has focus or something in it. Raised keeps it on the border. It needs the label words. */
    labelplace?: "above" | "inside" | "raised";
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    value?: number | `${number}`;
    min?: number | `${number}`;
    max?: number | `${number}`;
    step?: number | `${number}`;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    face?: "body" | "heading" | "code" | "display";
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. */
    look?: "outlined" | "filled" | "underlined";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Names the field, drawn by the field itself, where labelplace says. Left out, name it with a field-label. */
    label?: string;
    /** A short example of what to type, shown in the empty field in a quieter colour. It is never the field's name: a field-label is. */
    placeholder?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: number }>) => void;
  }>;
  /** One choice inside a select, a list of suggestions, a listbox or a combobox. In a select or a list of suggestions it is not shown: the block that holds it draws the choice. In a listbox or a combobox it is a row: the words typed so far are drawn heavier, and a chosen one has a tick. A row may hold an icon and a second line. A disabled one is still reached and read, cannot be chosen, and says why in the row. A title over a group of them is a text placed first in an option-group: it is not counted as a choice. */
  "ir-option": BlockElement<{
    /** What is sent when this choice is picked. */
    value: string;
    icon?: string;
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    /** The choice cannot be picked. It is still reached with the arrow keys and read, and says why in its reason. In a select, the browser's list shows the reason after the words. */
    disabled?: 'true' | 'false';
    /** What the choice says. */
    label: string;
    /** A second, quieter line under the words. */
    description?: string;
    /** Why the choice cannot be picked. Needed with disabled. */
    reason?: string;
  }>;
  /** A named group of options, such as buttons or ticks, that a listbox, a menu or a pick-one behaviour can sit on. It lays its options out one under another or side by side, and a screen reader says its name when focus enters it. It is a group until a behaviour tells it otherwise: the behaviour sets its role, and the group never takes it back. It holds no choice of its own and moves no focus. */
  "ir-option-group": BlockElement<{
    /** Whether the options stand one under another (column) or side by side, wrapping when there is no room (row). The default is column. */
    direction?: "column" | "row";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** The name of the group. A screen reader says it when focus first enters the group. */
    label: string;
  }>;
  /** Goes to an address on another site, or to one this site serves that has no page in the definition, such as a terms page or a sign-out route, or gets a file. It can look like a link or like a button, or be a picture: with an image in its picture slot the picture is the link, named by the picture's alt text, such as a photo that opens its full-size file. For an icon as the whole link, such as a source code mark, write icon and show icon-only, with no picture: the label still names it. A round one is look button with iconframe square, and round set to round where the brand's buttons are not. */
  "ir-outside-link": BlockElement<{
    /** Puts it into the waiting state from outside, as while a file is being made or another part saves: a spinner, its width kept, and presses do nothing. A press that runs an action of its own waits by itself, with no setting. */
    waiting?: 'true' | 'false';
    /** The address. It must start with https:, http:, mailto:, tel:, / or #. */
    href: string;
    /** Drawn as words with a line under them, or like a button. */
    look?: "link" | "button";
    emphasis?: "primary" | "secondary" | "quiet" | "danger" | "success" | "warning" | "text";
    density?: "compact" | "regular" | "roomy";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Where words that wrap sit. Start sets them at the start, with the icon beside their first line. Center is the default and draws the link as it always was. */
    align?: "center" | "start";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** Asks the browser to save the file rather than show it. Browsers only do this for files on the same site. */
    download?: 'true' | 'false';
    /** Whether a link that opens a new window draws the brand's new window symbol after its words. A screen reader hears the newwindowlabel words either way. With none, a person who can see is not told, so say it in the words or around the link where that matters. The default is show. */
    newwindowmark?: "show" | "none";
    /** Where the link opens. Here, the default, is this window. New is a new window or tab: the link carries rel noopener noreferrer, a screen reader hears the newwindowlabel words after its name, and a block that shows icons draws the brand's new window symbol after its words. It needs newwindowlabel. */
    opens?: "here" | "new";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    /** How the letters are drawn. The words stay as written for a screen reader. */
    case?: "none" | "upper" | "lower" | "title";
    /** Whether the link look has a line under its words. None is allowed only with a bold or heavy weight, so the link is still marked by more than colour (WCAG 1.4.1). Line is the default. The button look has no line. */
    underline?: "line" | "none";
    /** An icon drawn beside the label, by name from the brand's icon set. It is hidden from a screen reader, which reads the label. */
    icon?: string;
    /** Which side of the label the icon is drawn on. Start is the default. An arrow at the end turns round in a language read right to left. */
    iconplace?: "start" | "end";
    iconsize?: "tiny" | "small" | "regular" | "large" | "huge";
    icontone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** With icon-only only the icon is seen. The words are still required, and a screen reader still reads them, so the link keeps its name. The link stays the brand's tap size. Words is the default. */
    show?: "words" | "icon-only";
    /** With the button look, shows only the icon, in the frame a button's iconframe draws; the label stays as the name a screen reader says. square is at least the tap size each way, so it is a circle where its corners are round. padded is the tap height with room to the sides. Use it for a button that is a shape round an icon, such as a round one in a corner. For an icon with no frame of its own, use show icon-only. */
    iconframe?: "square" | "padded";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    /** The link covers the card it sits in, so a press anywhere on the card follows it. Other controls in the card can still be pressed on their own. Give a card one link set to cover at most. */
    cover?: 'true' | 'false';
    /** What the link does when the card it sits in is hovered or something in it has focus. With nudge it slides a little toward the reading end, by the brand's nudge. With action its words take the action colour. The move does not run for a person who asked for less motion. The default is none. */
    cardhover?: "none" | "nudge" | "action";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    /** How tall the link is. Tap keeps the tap height. Words makes it only as tall as its words, such as a name in a long table whose rows should not grow. That may be under 24px: WCAG 2.2 allows it only when a 24px circle round it touches no other target (2.5.8), and the WCAG gate measures that on every page. Tap is the default. */
    reach?: "tap" | "words";
    tap?: "compact" | "roomy";
    /** What the link says. It should say where it goes or what it gets. With show set to icon-only it is not seen, but it is still read out, so it names the link. It may be left out only when the link holds a picture with alt text, which then names it; the check refuses a link with neither (IR223). */
    label?: string;
    /** Read out when it opens a new window. */
    newwindowlabel?: string;
  }>;
  /** The browser's own modal window, drawn once and kept, with three parts for what it holds: a top, a body and a footer. It does only what the browser does: while open, the page behind it is out of reach, and Escape closes it. It holds no open state of its own: the overlay stack does. Give it a handle, and it registers into the stack by that handle; the page opens it with { "open": "<handle>" }, and it asks the stack to close itself when the browser closes it, when it is dismissed, or on { "close": "<handle>" }. A second overlay opens on top of it only when marked stacking, such as a confirm. It has no title or close button of its own: put them in its top, and name it with a label, or with labelledby pointing at the handle of a heading inside it, and describe it with describedby pointing at the words that say more. It may be an alert window, for a question that must be answered, and may put first focus in its body, in its footer or on itself. When it holds more than fits, either the whole window scrolls with its top and footer stuck to its edges, or only its body scrolls, as a region the keyboard reaches; a fade at the end of what scrolls shows there is more, until it is scrolled to the end. A top or footer with nothing in it takes no room. Each part takes the padding step all round, and less where two parts meet. It may send every set of tabs inside back to its first tab each time it opens. It may stand against one side of the screen, come in by a named motion, and be drawn on a step of the surface scale. Its width is a step of the panel scale, its height a step of the panel height scale, its words a step of the size scale, its padding a step of the space scale, its corners a step of the radius scale, its edge one of a few named edges, and the page behind it may be blurred by a step of the blur scale. It moves in and out with the brand's motion, and stays still for a person who asked for less. A site's code opens and closes it by the same handle: overlayStack().open('<handle>') and .close('<handle>'). */
  "ir-overlay": BlockElement<{
    /** Where a window with no side stands: the middle of the screen, or near its top, the brand's panel margin below the edge, at its own width. The default is center. */
    place?: "center" | "top";
    /** With true an overlay on a side stands off the edge by the brand's panel margin, with every corner rounded. */
    float?: 'true' | 'false';
    /** What covers the page behind it. Dim is the brand's backdrop, solid its backdrop colour with nothing through it, and none leaves the page as it is. The page is out of reach either way. The default is dim. */
    backdrop?: "dim" | "solid" | "none";
    /** Whether it is shown. The overlay stack sets it, and a page never does (IR147). Changing it to true opens it as the browser's modal window, and changing it to false closes it. */
    open?: 'true' | 'false';
    width?: "small" | "regular" | "large" | "half" | "full";
    height?: "fit" | "half" | "tall" | "full";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    shadow?: "none" | "low" | "raised" | "floating" | "top";
    /** The edge round it. Card is the brand's card edge and shadow. Line is a thin edge in the brand's line colour. Strong is the card's edge in the brand's strong line colour, with the card's shadow. None draws no edge. The default is card. */
    edge?: "card" | "line" | "strong" | "none";
    backdropblur?: "none" | "soft" | "strong";
    /** The id of the heading inside that names it, by that heading's handle: "@handle.title". Give this or a label (IR149). */
    labelledby?: string;
    /** The id of the words inside that describe it, by their handle: "@handle.description". A screen reader says them after its name. Words that are not drawn leave it undescribed. */
    describedby?: string;
    /** With true it is an alert window (role alertdialog): a question the person must answer before going on, such as whether to delete something. A screen reader says so as it opens. */
    alert?: 'true' | 'false';
    /** Where focus goes as it opens. Start is the first thing in it, the browser's own way. Body and footer are the first thing to press in that part, such as the first field, or the answer a person is most likely to give. Window is the window itself, so a screen reader starts at its title. The default is start. */
    firstfocus?: "start" | "body" | "footer" | "window";
    /** With true it is as wide as what it holds, such as a picture shown full size, and never wider or taller than the screen less the brand's fifth space on each side. */
    hug?: 'true' | 'false';
    /** With true the footer is a bar of its own: the brand's --footer-surface under a thin line, with the room all round it, as a row of answers at the foot of a window. Without it the footer has the surface of the window. */
    footerbar?: 'true' | 'false';
    /** Whether it may open on top of another open overlay, such as a confirm on top of an edit dialog. Left out, the overlay stack refuses it while another is open. */
    stacking?: 'true' | 'false';
    /** What scrolls when it holds more than fits. With dialog the whole window scrolls, and its top and footer stick to its top and bottom. With body only the body scrolls: the top and the footer stay where they are, and the body is a region, named as the window is, that a person reaches with the Tab key and scrolls with the arrow keys. Either way a fade at the end of what scrolls, as tall as the brand's --dialog-fade, shows there is more, and goes once it is scrolled to the end. The default is dialog. */
    scrolling?: "dialog" | "body";
    /** With true, each time it opens, before it shows, it sends ir-first (a plain event that does not bubble) to every element inside whose role is tablist, so every set of tabs inside goes back to its first tab. Without it, tabs inside keep the tab chosen last. */
    resettabs?: 'true' | 'false';
    /** Which edge of the screen it stands against, as a drawer or a sheet does. End and start follow the reading direction. On a side it fills the height, as wide as its width step (the brand's --drawer-width when none is named); at the top or the bottom it fills the width and grows as tall as the brand's --sheet-max. Its round step then rounds only the corners that face the page. Left out, it is centred. */
    side?: "end" | "start" | "bottom" | "top";
    /** How an overlay on a side comes and goes. Slide moves it in from its edge. Spring does the same at the brand's spring pace, going a little past and settling back. Fade lets it appear where it stands. None shows and hides it at once. The times and paces are the brand's motion settings, and nothing moves for a person who asked for less motion. The default is slide. */
    motion?: "slide" | "spring" | "fade" | "none";
    surface?: "page" | "raised" | "overlay" | "inverse";
    /** The name a screen reader gives the overlay. Leave it out only when labelledby points at a heading inside it. */
    label?: string;
    onclose?: (event: CustomEvent<Record<string, unknown>>) => void;
  }>;
  /** A grey shape that stands in for content still loading. */
  "ir-placeholder": BlockElement<{
    boxwidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    boxheight?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    /** The shape: a line of words, a block, a circle, or a row as tall as the brand's placeholder height, so a page does not move when its rows arrive. The default is line. */
    shape?: "line" | "block" | "circle" | "row";
  }>;
  /** A chart: figures drawn as bars, lines, areas and points on one or two axes, as the slices of a whole, or as a grid of cells. The figures come from the page's content or an answer as rows, and each series names the field it draws. A screen reader gets a table of the same figures. The arrow keys and a pointer give each row's figures. Series differ by pattern, dashes and shape as well as by colour. */
  "ir-plot": BlockElement<{
    /** The figures, one object for each place along the plot, such as a month. Bind it to the page's content or an answer. */
    rows: string;
    /** The field in each row that names it, such as month. */
    x?: string;
    /** What is drawn, at most eight. The words for series 1 are nameone, and so on. */
    series: string;
    /** Reference lines, at most four, such as a target. The words for the first are lineone. */
    lines?: string;
    /** Marks on axes, the default. A pie or a donut shows each row's share of the first series. Cells are a grid with a line for each series, where a larger figure is a larger, fuller square. */
    look?: "axes" | "pie" | "donut" | "cells";
    /** The rows run down the plot and the figures across it, for long names. */
    across?: 'true' | 'false';
    /** No axes, labels or key: a small line of figures beside words, such as a trend. */
    bare?: 'true' | 'false';
    /** What the field x holds: words, the default, a number placed where it falls, a day or a month. */
    xkind?: "words" | "number" | "date" | "month";
    kind?: "number" | "money" | "percent";
    /** The three-letter code of the currency, such as EUR, for money. */
    currency?: string;
    endkind?: "number" | "money" | "percent";
    /** The currency of the end axis. */
    endcurrency?: string;
    /** The lowest the axes go. Left out, it follows the figures. */
    min?: number | `${number}`;
    /** The highest the axes go. */
    max?: number | `${number}`;
    minheight?: "short" | "regular" | "tall";
    /** What the chart shows, such as "Sales by month". It names the drawing and the table. Required. */
    label: string;
    /** What series 1 is called, in the key, the note and the table. */
    nameone?: string;
    /** What series 2 is called, in the key, the note and the table. */
    nametwo?: string;
    /** What series 3 is called, in the key, the note and the table. */
    namethree?: string;
    /** What series 4 is called, in the key, the note and the table. */
    namefour?: string;
    /** What series 5 is called, in the key, the note and the table. */
    namefive?: string;
    /** What series 6 is called, in the key, the note and the table. */
    namesix?: string;
    /** What series 7 is called, in the key, the note and the table. */
    nameseven?: string;
    /** What series 8 is called, in the key, the note and the table. */
    nameeight?: string;
    /** What reference line 1 is called. */
    lineone?: string;
    /** What reference line 2 is called. */
    linetwo?: string;
    /** What reference line 3 is called. */
    linethree?: string;
    /** What reference line 4 is called. */
    linefour?: string;
    /** Heads the column of the rows' names in the table, such as "Month". Left out, the label does. */
    xname?: string;
    /** Shown in the hole of a donut, such as the total. */
    middle?: string;
  }>;
  /** How far along a task is. How tall its bar is comes from the brand setting --meter-height. */
  "ir-progress": BlockElement<{
    /** How far it has got. Leave it out when that is not known. */
    value?: number | `${number}`;
    /** The value that means finished. */
    max?: number | `${number}`;
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** A straight bar, the default, a whole ring, or an arc over the top half. The line's thickness is the brand setting --meter-height. */
    look?: "bar" | "ring" | "arc";
    width?: "icon" | "avatar" | "thumb" | "card" | "full" | "logo" | "headshot";
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
    /** Shown in the middle of a ring or an arc, such as the value written out. It is also what a screen reader says for the value. */
    words?: string;
  }>;
  /** A quotation, with its source. */
  "ir-quote": BlockElement<{
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    align?: "start" | "center" | "end";
    clamp?: "1" | "2" | "3" | "4" | "5" | "6";
    /** Cuts the words at one line, with an ellipsis. The same as clamp 1. */
    truncate?: 'true' | 'false';
    /** The words quoted. */
    text: string;
    /** Who said it, or where it is from. */
    source?: string;
  }>;
  /** One choice out of a few. Radios with the same name work as a set. With look card it is a card to pick, such as a theme with a small picture of it above its name. With tone its chosen circle is in that colour (a card draws no circle). */
  "ir-radio": BlockElement<{
    /** One radio of its set must be chosen before the form is sent. For a whole set, say it once on a field-group around them. */
    required?: 'true' | 'false';
    /** The name the value is sent under. */
    name: string;
    /** What is sent when this one is chosen. */
    value: string;
    /** Whether it starts chosen. */
    checked?: 'true' | 'false';
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field?: string;
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    controlsize?: "small" | "large";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** An icon before the words of the label, by name from the brand's icon set, such as a phone beside "Text message". It is hidden from a screen reader, which reads the words. */
    icon?: string;
    /** With card the radio is a card: what is in content sits above the label, the dot is not drawn, and the chosen card has a thicker edge in the picking colour and heavier words, so it does not rest on colour. It is still a radio, read out and moved with the arrow keys. padding is the room inside it, a step of the space scale, never less than its chosen edge takes; left out, step 3. The default is none. */
    look?: "none" | "card";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Draws the box from the brand's settings (its line, surface, action colour and corner radius) instead of the browser's own box. The default is the browser's. */
    drawn?: 'true' | 'false';
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** Names the choice. Pressing the words chooses it too. */
    label: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** Keeps a fixed shape, such as 16 by 9. */
  "ir-ratio-box": BlockElement<{
    ratio?: "square" | "wide" | "classic" | "tall" | "portrait" | "logo";
    cap?: "none" | "screen";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
  }>;
  /** A named part of a page: header, navigation, main, side, footer, search, or a section of its own, such as a panel of filters. With look bar, its links are a header's, the current one with a line under it in the action colour. With look side, its links are rows of a side navigation, the current one with a fill, its words and a mark down its start side, each a brand setting (--nav-current-surface, -text, -mark; in a dark side bar --inverse-nav-current-surface and -mark). A link with no tone takes --side-link-text at rest, and --inverse-side-link-text in a dark side bar. The room inside a row is --side-item-room, and between its icon and words --side-item-gap. A side bar or a drawer of links uses it. paddingstart is room above what is inside and paddingend room below it; the sides are paddinginline. */
  "ir-region": BlockElement<{
    kind: "header" | "navigation" | "main" | "side" | "footer" | "search" | "section";
    /** A name a skip-link can jump to. */
    anchor?: string;
    /** A look for the blocks placed in it, from a closed list (0055). With bar, links are quiet pills in one line that grows to fill the line, the page being shown marked by a bar under it, and a divider among them splits them into groups. Narrower than the 2xl container size, the region takes a line of its own and its links are full rows, the page being shown marked down the start edge. With side, as a navigation down the side of a page draws them: headings small and quiet, links full rows, the page being shown filled with the highlight surface, semibold and marked down its start edge. Every value is a brand setting. The default is none. */
    look?: "none" | "bar" | "side";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingstart?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingend?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    /** What a screen reader calls the region. Give it when a page has two of the same kind. A section needs it. */
    label?: string;
  }>;
  /** Paragraphs, headings, lists and pictures, with bold, emphasis, links and line breaks, drawn from structured content, never from markup. It is also how a link sits among words, such as a line agreeing to terms: one paragraph whose parts carry the links, so each language puts them in its own order, and in a stack with align center it is centred. Its pictures may share one look: a backing, room round them, a corner and an edge. With tone every word takes one step of the brand's tones, such as muted for a note, and a link in it keeps its line, so it still reads as a link. */
  "ir-rich-text": BlockElement<{
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    iconsize?: "tiny" | "small" | "regular" | "large" | "huge";
    icontone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** The blocks. A block with only parts is a paragraph. `heading` (2 to 6) makes it a heading. `item` makes it an item of a bulleted or numbered list, and `depth` (1 to 3) puts it in a list inside the item before. A part with a `link` may take `opens`: `new` opens it in a new window, and needs the `newwindowlabel` words. `image` names a registered image. `leftOut` says, in plain words, what the source had that rich-text does not draw. */
    value: string;
    picturebacking?: "page" | "raised" | "overlay" | "inverse";
    picturepadding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    pictureround?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    /** Draws the brand's thin rule round each picture, so a picture reads as a panel of its own. Off when left out. */
    pictureedge?: 'true' | 'false';
    /** Read out after a link that opens a new window. A link with opens set to new and no words opens here. */
    newwindowlabel?: string;
  }>;
  /** Places blocks side by side when there is room, and stacks them when there is not. A row on a wide screen that is a stack on a phone is narrow stack: below 24rem of its own width each item takes a full line. With overlap small pictures sit partly over each other, such as the people on a task. paddingstart is room above what is inside and paddingend room below it; the sides are paddinginline. */
  "ir-row": BlockElement<{
    /** With a tabs look or segments, the items stand one under another, the chosen one marked at its start side, and a screen reader is told the set is vertical. With tabs, the up and down arrows then move between them. */
    upright?: 'true' | 'false';
    /** Gives every item the same width, whatever its words, such as tabs, segments or steps that share a row. */
    equal?: 'true' | 'false';
    /** With look segments, the segments sit on a muted track and the chosen one is raised off it. */
    raised?: 'true' | 'false';
    /** Where the items sit along the row and how the room left over is shared: at the start, in the centre or at the end, or spread apart (the first and last at the edges), around (equal room round each item) or evenly (equal room between each item and the edges). The default is start. It fights grow, because a growing item takes the room spread would share out. */
    spread?: "start" | "center" | "end" | "apart" | "around" | "evenly" | `${string} ${string}`;
    /** How the items line up across the row: by their tops, their middles, their bottoms, the first line of their words, or stretched to the tallest. Left out, a row with grow set to first lines up by the bottoms (a field beside its button) and any other row by the middles. */
    align?: "start" | "center" | "end" | "baseline" | "stretch" | `${string} ${string}`;
    /** Which one item takes the room the others leave, such as a field beside its button (first) or a divider after a title (second or last). With ends the first and the last item share it, so a few words sit between two dividers, as "or continue with" does; give that row narrow keep. The default is none. */
    grow?: "none" | "first" | "second" | "third" | "last" | "ends";
    /** What the row does when it is narrow. With stack every item takes a full line. With wrap items keep their own width and share lines. With keep they stay on one line however narrow, and the growing item shrinks to fit, so a text with truncate in it is cut on that line, as the words beside a message's symbol do. Left out, a row with grow set to first stacks and any other row wraps. */
    narrow?: "stack" | "wrap" | "keep";
    /** With last-end the last item sits at the end of the line it is on, such as a close button after a few words. No empty block is needed to push it, so nothing takes a line of its own when the row wraps. The default is none. */
    push?: "none" | "last-end";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    overlap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** Makes the row as wide as what it holds, for a group inside another row, such as a bar's actions. It is then no size container, so nothing inside it measures it. Left out, the row takes the width its parent gives it and is a size container, except in a box as wide as what it holds, such as a card in a row or a bar, or a box in a centred stack, where it is not one, so its words are not squeezed. */
    fit?: 'true' | 'false';
    /** A look for the blocks placed in it, from a closed list (0055). With brand it holds a site's name and mark: the words in the heading face, semibold, and a link in it not underlined. With segments it holds radios drawn as joined segments, one line as wide as what it holds, the picked one with a thick inside edge and heavier words so it does not rest on colour; a button placed in it is joined as a toggle button is, anything else is not shown, and the row's own layout settings do nothing. With tabs, pills, cards or outline it is the row of a set of tabs (with select-one): its buttons are quiet tabs, muted until hovered, and the chosen one is darker and semibold, so it never rests on colour; tabs sits them on a thin rule and marks the chosen one with a bar in the action colour, pills fills the chosen one with the highlight surface; track sits all the tabs in one muted rounded track and lifts the chosen one onto the surface; cards stands each tab as a card on a thin rule, the chosen one edged on three sides and open below; outline gives each tab an edge of its own, the chosen one thicker and in the action colour. With bar it is a bar of menus side by side, as an editor's File and Edit, held in one edge in the line colour, the button of each menu drawn at the bar's own height, room and corners. With a tabs look, overflow, numbers, tabpadding, numbergap and numbertone shape the row, and its other layout settings do nothing. Every value is a brand setting. The default is none. */
    look?: "none" | "brand" | "segments" | "tabs" | "pills" | "track" | "cards" | "outline" | "bar";
    /** With a tabs look, what the row does when its tabs do not fit on one line, as on a phone. Wrap puts them on a second line. Scroll keeps them on one line that scrolls sideways, and select-one brings the chosen tab into view. The default is wrap. */
    overflow?: "wrap" | "scroll";
    /** With a tabs look, each tab shows its place, 01, 02, 03, before its words, in the muted colour or the numbertone step. The number is part of the tab's name, so a screen reader says what is shown. */
    numbers?: 'true' | 'false';
    tabpadding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    numbergap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    numbertone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    tap?: "compact" | "roomy";
    density?: "compact" | "regular" | "roomy";
    gapinline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    gapblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingstart?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingend?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
  }>;
  /** Events on a grid of time, by their start and end, over one to seven days or over several resources on one day. Events that overlap stand side by side. The grid is one stop of the Tab key, the arrows go from event to event, and End goes to a free time. With edit, an event is moved and made longer or shorter by dragging, by Alt with the arrows or by the buttons in its slots, and empty time makes a new one. For one month of days to pick from, use the calendar recipe. */
  "ir-schedule": BlockElement<{
    /** The events. Bind it to the page's content or an answer. */
    events: string;
    /** The first day shown, such as 2026-06-01, or the day of the resources. Left out, today. Bind it to a value the page's buttons change. */
    start?: string;
    /** How many days stand side by side. One, unless said. */
    days?: "1" | "2" | "3" | "4" | "5" | "6" | "7";
    /** Rooms, people or other things, a column for each on the day start. */
    resources?: string;
    /** The first hour shown, 0 to 23. 8, unless said. */
    from?: number | `${number}`;
    /** The hour the grid ends at, 1 to 24. 18, unless said. */
    to?: number | `${number}`;
    /** The step a drag, a key or a button moves by. Half an hour, unless said. */
    step?: "quarter" | "half" | "hour";
    /** Events can be moved, made longer or shorter and made. Without it they can only be opened. */
    edit?: 'true' | 'false';
    /** What the schedule shows, such as "Room bookings". It names the grid. Required. */
    label: string;
    /** What a screen reader says after an event or a free time that can be changed, such as "Alt and arrows move it. Alt, Shift and up or down change its end. End goes to a free time." Needed with edit. */
    hint?: string;
    onmove?: (event: CustomEvent<{ id: string; start: string; end: string; resource: string }>) => void;
    onmake?: (event: CustomEvent<{ start: string; end: string; resource: string }>) => void;
    onopen?: (event: CustomEvent<{ id: string }>) => void;
  }>;
  /** An area that scrolls inside itself. With follow it starts at its end and stays there as rows are added, unless the person has scrolled up, as a chat or a log does. It may fade its words out above its end, in the colour of the surface it sits on, until it is scrolled to the end. With look bare it has no frame and no padding. How tall it may grow is --scroll-max, set in brands/shared.css or in every brand; it may follow the height of the screen, such as min(60dvh, 32rem). A group of rows in a card that would squeeze on a phone goes in one with look bare, height all and a contentwidth: it scrolls sideways, by touch or with the arrow keys once it has focus, and the page does not. */
  "ir-scroll-box": BlockElement<{
    boxwidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    boxheight?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
    /** How the box is drawn. Framed, the default, has an edge and room inside it. Bare has neither, so a list in it is flush with what is round it, such as a list of chats in a side column; its focus ring, and the rings of what is in it, are drawn inside. */
    look?: "framed" | "bare";
    /** How tall the box is. Max, the default, is as tall as what is in it up to the brand's --scroll-max. Rest is what the others in its stack leave, whatever it holds: the messages of a chat between its head and its composer. Put it straight in a stack with height stays or screen; anywhere else it is as tall as max. All is as tall as what is in it, with no greatest height, for a box that scrolls sideways only. */
    height?: "max" | "rest" | "all";
    contentwidth?: "narrow" | "regular" | "wide" | "wider";
    fade?: "page" | "raised" | "overlay" | "inverse";
    /** Starts scrolled to its end and stays there as rows are added or words grow, unless the person has scrolled up; scrolling back to the end follows again. For a chat or a log. To have new rows read out too, add the live-region behaviour. */
    follow?: 'true' | 'false';
    /** What a screen reader calls the area. Required, because the area can be reached with the keyboard. */
    label: string;
  }>;
  /** A date, a time, or both, typed part by part in the brand's own look, with one edge round them, or a start and an end in one edge. Use date-field or time-field first: they are the browser's own, with a phone's own picker. Use this one where the parts must be in the page's language and region whatever the browser is set to, where seconds or a range are typed, or where the brand must draw the parts. It sends the value as date-field does, so required, min and max work in a form. */
  "ir-segment-field": BlockElement<{
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** A date such as 2026-12-07, a time such as 09:30, or both as 2026-12-07T09:30. */
    value?: string;
    /** What is typed: a date, the default, a time, or a date with a time. */
    holds?: "date" | "time" | "date-time";
    /** A start and an end in one edge. */
    range?: 'true' | 'false';
    /** The end of a range, written as value is. */
    end?: string;
    /** The name the end of a range is sent under. */
    endname?: string;
    /** The order of a date's parts. Left out, as the page's language and region write it. */
    order?: "dmy" | "mdy" | "ymd";
    /** A 12 hour clock with a part for before and after noon, or 24 hours. Left out, the page's region decides. */
    hourcycle?: "12" | "24";
    /** The time has a part for seconds. */
    seconds?: 'true' | 'false';
    /** How far Up and Down move the minutes. Any minute can still be typed. */
    step?: "1" | "5" | "10" | "15" | "30";
    /** The least value, written as value is. */
    min?: string;
    /** The greatest value, written as value is. */
    max?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    /** The value is shown and read, and cannot be changed. */
    readonly?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. */
    look?: "outlined" | "filled" | "underlined";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** What a screen reader says for a part with nothing in it, such as "Empty". */
    emptylabel: string;
    /** The name of the first end of a range, such as "Start". Needed with range. */
    startlabel?: string;
    /** The name of the last end of a range, such as "End". Needed with range. */
    endlabel?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string; end: string }>) => void;
  }>;
  /** Pick one from a list. To start with nothing chosen and no words, give value "" and no placeholder. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-select": BlockElement<{
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** The value of the option picked to start with. With "", or any value no option has, and no placeholder, nothing is chosen and no words show, while the field-label still names it for a screen reader. Do not write a blank placeholder. */
    value?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    density?: "compact" | "regular" | "roomy";
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. Bare has no edge and no fill at rest, for a composer inside a panel or a small list of choices in a line of words. The edge comes back under a pointer, in use and for an error. */
    look?: "outlined" | "filled" | "underlined" | "bare";
    /** The icon drawn as the arrow at the end, by name from the brand's icon set, such as a filled triangle, in place of the brand's down symbol. */
    arrowicon?: string;
    /** Where the select's own label sits. Above is the default. Inside draws it in the select's box, resting while the placeholder is picked and lifting onto the border once there is a choice. Raised keeps it on the border. It is then the select's name, so use no field-label for it. */
    labelplace?: "above" | "inside" | "raised";
    /** Names the select, drawn by the select itself, where labelplace says. Left out, name it with a field-label. */
    label?: string;
    /** Shown as a first choice that cannot be picked, until a person picks one, such as Choose a size. With required set, the form is not sent while it is shown. */
    placeholder?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** Lets a keyboard user jump past the navigation. */
  "ir-skip-link": BlockElement<{
    /** The "anchor" setting of the region to jump to. */
    to: string;
    tap?: "compact" | "roomy";
    /** What the link says. It shows only when it is reached with the keyboard. */
    label: string;
  }>;
  /** A value picked along a line. */
  "ir-slider": BlockElement<{
    /** How far Page Up and Page Down move. Left out, the browser moves a tenth of the line. */
    bigstep?: number | `${number}`;
    /** The line stands upright, with more upwards, at the brand's --slider-length. */
    upright?: 'true' | 'false';
    /** Ticks drawn at their own values, each with its number or its words. On a mark with words, a screen reader hears them after the number. */
    marks?: string;
    /** Writes the value over the thumb, in the page's way of writing numbers. It is always shown, not only under a pointer. */
    showvalue?: 'true' | 'false';
    /** It cannot be changed, and says so. It is drawn as usual, stays in the Tab order and is sent with its form. */
    readonly?: 'true' | 'false';
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    value?: number | `${number}`;
    min?: number | `${number}`;
    max?: number | `${number}`;
    step?: number | `${number}`;
    /** The slider cannot be moved. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: number }>) => void;
  }>;
  /** Pushes blocks apart. With size fill, or no size, it takes the room left over in a row or a stack. Placed straight in the list of a page with the full frame, it takes the room left of the screen's height: one puts what follows at the foot, two put what is between them in the middle. The size may change by screen, such as "8 lg:0" for room on a phone only. */
  "ir-spacer": BlockElement<{
    size?: "fill" | "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
  }>;
  /** Places blocks one under another. With surface it is drawn on a surface of its own, such as a dark side bar with inverse: words, links, lines, icons and buttons inside read on it, as in a drawer with the same surface. With wash set to action it is a section filled with the brand's action colour, such as a call to sign up, and what is in it takes the colour that reads on the fill. A brand with --wash-action-end runs that fill to a second colour, a gradient, as on a hero panel or the side of a sign-in page. With wash set to scrim it is a see-through layer over a picture, placed over it in a layer, and what is in it takes the scrim's words colour. A main part inset beside a side bar is a stack with surface, round, padding and push last-down in a column with height screen and padding, as the blocks guide shows. Its shadow and its corner may be there only from a screen size up, such as shadow "none lg:low". A chat bubble is this stack with round and padding, placed in a row so it is only as wide as its words: a row with spread end puts it at the end. paddingstart is room above what is inside and paddingend room below it; the sides are paddinginline. */
  "ir-stack": BlockElement<{
    /** Where notices stand: a corner of the screen or the middle of an edge. Start and end follow the reading direction. Only with look notices. The default is bottom-end. */
    pin?: "bottom-end" | "bottom" | "bottom-start" | "end" | "start" | "top-end" | "top" | "top-start";
    offset?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    push?: "none" | "last-down";
    align?: "start" | "center" | `${string} ${string}`;
    /** A look for the blocks placed in it, from a closed list (0055). With quiet, the words in it are in the muted colour, at normal line height, as the longer words of a message are. With side, it is a strip down the side of a page as wide as the brand's sidebar width, with a line down its end edge, however it is nested, so a side bar needs no spacer to hold its width; while a part placed in it is hidden it is only as wide as what still shows, and has no line. Rail is the same, but keeps the line while a part is hidden, and is also only as wide as what it holds while every link in it has iconalone. For a narrow bar of icons write look rail and, on each link, icon and iconalone true; to fold one by state, bind the look and each iconalone to the same value. A rail whose links show words is the sidebar width. The page being shown is filled and marked in a rail as in the open side bar, an icon alone too. Every value is a brand setting. With menu, each button in it is drawn as a row of a list, as a menu's items are: full width, words at the start, a soft fill when hovered or focused, and the stack scrolls when the list is long. With menu-ticks it is the menu look with the ticks of its checkboxes and radios drawn bare: no box, only the mark when ticked. With options, it is a list of choices that opens over the page, as a combobox's does: the overlay's edge and surface, scrolling when long, and each option placed in it a full-width row, filled when hovered or when it is the active choice. With notices, it holds short notes such as a toast's, fixed in the bottom corner at the reading end of the screen, above the page and its bars, the newest last, each as wide as the brand's overlay width and never wider than the screen less room on each side; it takes no presses of its own, so the page under it stays reachable. With sections, it is a run of the sections of a page: the room between them is the brand's section gap, and the room after a heading placed in it is the brand's section heading gap, so pages keep one rhythm and need no spacers. It takes no gap of its own. With label-resting and label-raised, the first thing in it is a name drawn on the box of the control after it, as a text field's label inside is: resting where the control's words would be, which are then not drawn, or raised onto its edge. Choose between the two by whether the control has a value. With tree, the items of a tree are drawn: a selected one filled with heavier words, and one that can be ticked with a box before its words. The default is none. */
    look?: "none" | "quiet" | "side" | "rail" | "menu" | "menu-ticks" | "options" | "notices" | "sections" | "label-resting" | "label-raised" | "tree";
    /** Whether a side or a rail has its line down its end edge, such as none for a side bar told apart by its surface alone. The default is line. */
    edge?: "line" | "none";
    /** With screen, the stack is at least as tall as the screen, for a column on a plain page or one of two halves side by side. A spacer that fills then shares the room left: one above and one below put what is between them in the middle. A full page already takes the screen's height, so there a spacer is enough. The default is auto, as tall as what it holds. With stays it is a side bar: as tall as the screen, it stays at the top while the page scrolls and scrolls its own list; where the columns stack on a narrow screen, give it "screens": "lg" and put a drawer there. A bar in a column after it in the same row does not push it down. */
    height?: "auto" | "screen" | "stays";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingstart?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    paddingend?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8" | `${string} ${string}`;
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** With wash, words and everything else inside take the wash's words colour (--wash-warning-text for warning, and so on), as they do in a stack filled with the action wash, and what has a surface of its own, such as a field, a card or a main button, takes the fill and the words. A tone written inside is not drawn. Without it they keep the page's colours. The action, solid and scrim washes always do this. */
    washwords?: 'true' | 'false';
    surface?: "page" | "raised" | "overlay" | "inverse";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5" | `${string} ${string}`;
    shadow?: "none" | "low" | "raised" | "floating" | "top" | `${string} ${string}`;
  }>;
  /** A small mark for online, away or offline. The marks differ in shape, never in colour alone. */
  "ir-status-dot": BlockElement<{
    state: "online" | "away" | "offline";
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
  }>;
  /** A list of suggestions a text-field can offer as you type. The browser draws the list, so it is the simple choice for a short list with nothing to style. For a long list, or one that needs a look of its own, use combobox. */
  "ir-suggestions": BlockElement<{
    /** The name a text-field gives as its "suggestions" setting. */
    name: string;
  }>;
  /** Something that is on or off, and takes effect at once. Space and Enter both flip it. Enter never submits a form from a switch, as on a switch drawn as a button, and a held or composing Enter does nothing. With tone its track is that colour while on. */
  "ir-switch": BlockElement<{
    /** What is sent when it is on. The default is "on". */
    value?: string;
    /** Puts it into the waiting state from outside, as while a file is being made or another part saves: a spinner, its width kept, and presses do nothing. A press that runs an action of its own waits by itself, with no setting. */
    waiting?: 'true' | 'false';
    /** It cannot be changed, and says so. It is drawn as usual, stays in the Tab order and is sent with its form. */
    readonly?: 'true' | 'false';
    /** The name the value is sent under. */
    name: string;
    /** Whether it starts on. */
    checked?: 'true' | 'false';
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field?: string;
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    tap?: "compact" | "roomy";
    controlsize?: "small" | "large";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    track?: "none" | "faint" | "strong" | "tone";
    /** Where the control sits. With end the label comes first and the control is at the end of the whole line, as in a list of settings. A field-hint with the same "for", placed after it, is the line of help under the label. The default is start. */
    controlplace?: "start" | "end";
    /** An icon before the words of the label, by name from the brand's icon set, such as a phone beside "Text message". It is hidden from a screen reader, which reads the words. */
    icon?: string;
    /** The label is read aloud and not drawn, so only the switch shows, as the switch in a row of a table. It still names the switch for a screen reader, and the switch keeps its tap size. */
    labelunseen?: 'true' | 'false';
    /** It must be on before the form is sent. */
    required?: 'true' | 'false';
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** Names the switch. Pressing the words flips it too. */
    label: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: boolean }>) => void;
  }>;
  /** Facts in rows and columns. It has a caption and a header for every column. It scrolls sideways inside its own box on a narrow screen. Where the columns would squeeze there, such as names that wrap, give minwidth a step of the frame scale: the table is at least that wide, so it scrolls sideways in its box and the page does not. paddingblock is the room of every cell and head; to give only the cells room and leave the head as the brand draws it, set the brand's --table-cell-padding-block; the sides of every cell and head are --table-cell-padding-inline. One table takes its own room with padding, paddinginline or paddingblock, so no second brand is needed; headfit keeps a head that holds a tick box as tall as a head of words. A column of tick boxes is fit in widths, so it is no wider than a box. A column of long names has a step in widths and is listed in cut, so its words end in an ellipsis. */
  "ir-table": BlockElement<{
    /** The columns that hold numbers, counted from 1 and written with spaces, such as "2 3". Their words sit at the end of the cell. */
    numeric?: string;
    /** The caption is read aloud and not drawn, for a table whose place already says what it shows. It still names the scrolling box for a screen reader. */
    captionunseen?: 'true' | 'false';
    /** Where a drawn caption sits. Above is the default. Below puts it under the rows, in the middle, in the muted colour, as a note about the whole table. */
    captionplace?: "above" | "below";
    padding?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    /** One item for each row, in the order the rows are drawn: muted, warning, danger, chosen or none, or the row's own record, whose tone is read, so the list the cells are made from can be given here too. Colour is never the only cue: words or a mark in a cell must say what the tint means (WCAG 1.4.1). Inside a strong band no row is tinted. */
    rowtones?: string;
    /** The column, counted from 1, whose cell is each row's header, so a screen reader names the row by it. It is rowheader for a column other than the first: with rowheader for the first column, this for any other. Give one of the two; the check refuses both. */
    rowheadercolumn?: number | `${number}`;
    /** The column, counted from 1, that the rows are sorted by. Its head says which way, in aria-sort, and the table stays a table with the usual Tab order. Put a button in the head to sort by; the page sorts the rows. 0 is none. In a table with the grid-cells behaviour, give the behaviour its sortcolumn instead. */
    sortcolumn?: number | `${number}`;
    /** Which way the sorted column runs. None, and left out, say nothing. */
    direction?: "ascending" | "descending" | "none";
    /** With stickyheads, the page scrolls both ways for a table wider than its room, and the heads stop at the top of the window, below a sticky bar, moving sideways with their columns. For a page that is mainly its table. Under 48rem of width the table scrolls in its own box instead, so the page still reflows (WCAG 1.4.10). Nothing round the table may clip or scroll, such as a box with its own overflow. */
    pagescroll?: 'true' | 'false';
    /** Tints the row under a pointer, to follow it across a wide table. A tinted row keeps its own tint. */
    rowhover?: 'true' | 'false';
    /** Keeps the first column, or the first two such as a tick box and a name, in view while the table scrolls sideways. The row's tint stays on them, the column heads stay with them, and a focused control is scrolled clear of them. On a screen too narrow for them, only as many stay as leave a third of the table to scroll in. */
    stickycolumns?: "1" | "2";
    /** Keeps the column heads in view while the rows scroll. While the table fits its room they stop at the top of the page, below a sticky bar. While it is wider than its room, the table scrolls both ways in its own box, no taller than the screen, and the heads stop at the top of that box. */
    stickyheads?: 'true' | 'false';
    /** How the column heads are drawn. Plain, the default, is the head weight in the text colour. Muted draws them small, muted and in the regular weight, and text or rich text in a head takes that look, so bold words and links still show. */
    headlook?: "plain" | "muted";
    /** A checkbox with labelunseen in a column head, such as the box that picks every row, takes no more height than a line of words, so the head is as tall as one of words. The box keeps its tap size, which reaches into the room above and below. */
    headfit?: 'true' | 'false';
    /** Makes the first cell of every row its header, so a screen reader names the row. For a column other than the first, give rowheadercolumn, the column's number, in its place; the check refuses both. */
    rowheader?: 'true' | 'false';
    /** How the table is drawn. Plain is the default. Grid draws a data grid: a frame with the corners of a control, a header and rows of the brand's grid heights, the room at the sides of a cell the brand's grid room, a thin mark at the end of each header cell, and a rule under every row. */
    look?: "plain" | "grid";
    minheight?: "short" | "regular" | "tall";
    firstweight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    /** The width of each column from the first, written with spaces as steps of the column scale, such as "narrow wide wide regular". Two more words are allowed: fit, a column no wider than what is in it, such as one of tick boxes, and rest, a column with no width of its own, which takes what the others leave. A column is never narrower than its longest word, unless it is listed in cut. A grid with columns is drawn in fixed columns, takes no fit, and leaves the rest of the width empty. */
    widths?: string;
    /** The columns whose text and links are one line cut with an ellipsis, counted from 1 and written with spaces, such as "2 4". Give each a step in widths, or rest. The full words show in a note over the page, so no row moves: when a mouse rests on the cell, when the keyboard is on it or on a link in it, and when a finger touches the words. Escape puts the note away. A table with cut words and no control in their cells has one more Tab stop, and Up and Down go between them. On a touch screen a link is not cut, since a touch follows it. A screen reader always reads the full words, and paper shows them. */
    cut?: string;
    /** Keeps the words of every cell on one line. The table then scrolls sideways inside its box on a narrow screen, as it does when it is wider than its room. */
    nowrap?: 'true' | 'false';
    minwidth?: "narrow" | "regular" | "wide" | "wider";
    /** Which rules are drawn round the cells: under each row, between columns, both, or none. Rows is the default. The rule under the column heads is the brand's and stays. */
    lines?: "rows" | "columns" | "both" | "none";
    /** The cells of the body that run across columns or down rows, each with the row and column it starts at, counted from 1. The cells after it flow round it, so give one block fewer for each place it covers. */
    spans?: string;
    /** A row over the column heads that names groups of them, written with spaces from the first column: a number is that many columns under one block of the groups slot, and "-" is one column with no group, such as "- 2 3". The numbers add up to the number of columns. */
    groupspans?: string;
    /** How many columns each cell of the foot slot takes, in order, written with spaces, such as "3 1" for a total under four columns. A cell not listed takes one. */
    footspans?: string;
    /** Each row takes one block more, after its cells, drawn across a row of its own under it and shown only while the block is not hidden. Open it from a button in a cell with the disclose behaviour, pointing its panel at the block, as the expandable-table recipe does. */
    detail?: 'true' | 'false';
    /** Says what the table shows. Required, because it also names the scrolling box for a screen reader. */
    caption: string;
  }>;
  /** A label. Without anything inside it is a plain filled chip. With a fill it takes a data colour and the words that go with it. With a tone and no fill, its words and edge take a step of the brand's tones on the surface behind it, such as accent for skill chips. What the page puts in its end slot is drawn inside it after the words, such as the remove button of the removable-tag recipe. */
  "ir-tag": BlockElement<{
    /** With wash, draws a thin edge in the colour that matches it (--wash-<step>-edge), or in the line colour for a wash with none. */
    washedge?: 'true' | 'false';
    fill?: "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    face?: "body" | "heading" | "code" | "display";
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    /** Whether a filled tag has an edge. None takes it off, and is allowed only with a fill: a data fill is held at 3:1 against the page, so the fill still marks the tag. Line is the default. */
    edge?: "line" | "none";
    paddinginline?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    outline?: "none" | "faint" | "strong" | "tone";
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    /** What the tag says. */
    label: string;
  }>;
  /** Pairs of a name and its value. */
  "ir-term-list": BlockElement<{
    /** Where each name sits. Beside is the default: a column of names on a wide block, and the value under its name on a narrow one. Above puts each name over its value at every width, as for a card on a narrow screen. It is still a list of names and values to a screen reader. */
    nameplace?: "beside" | "above";
  }>;
  /** A line or paragraph of text. */
  "ir-text": BlockElement<{
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    weight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    face?: "body" | "heading" | "code" | "display";
    tone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    leading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose" | `${string} ${string}`;
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    /** How the letters are drawn: as written, in capitals, in small letters, or with a capital to start each word. The words stay as written for a screen reader. */
    case?: "none" | "upper" | "lower" | "title";
    align?: "start" | "center" | "end" | `${string} ${string}`;
    clamp?: "1" | "2" | "3" | "4" | "5" | "6";
    /** Cuts the words at one line, with an ellipsis. The same as clamp 1. */
    truncate?: 'true' | 'false';
    numbers?: "tabular" | "proportional";
    /** Draws the words struck through, for words that no longer hold, such as an old price. Give strucklabel with it: a screen reader hears those words first. */
    struck?: 'true' | 'false';
    measure?: "narrow" | "regular" | "wide" | "none";
    /** The words are read aloud by a screen reader and not drawn, for a control that a person knows by its look, such as an icon or a slider with nothing beside it. The words are still required. */
    unseen?: 'true' | 'false';
    /** With clamp, keeps room for that many lines when the words fill fewer, so titles or summaries in a row of cards line up. */
    keeplines?: 'true' | 'false';
    /** Keeps one line of the text's own line height when its words are empty, such as a change a card has not got, so a row of cards stays even. While it is empty it is hidden from a screen reader. Use it in place of a word of only spaces, which the check refuses (IR218). */
    reserve?: 'true' | 'false';
    /** The words. May have blanks filled from data. */
    text: string;
    /** What a screen reader hears before struck words, to say what striking them means, such as 'No longer'. */
    strucklabel?: string;
  }>;
  /** Several lines of typed input. It grows with what is typed. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-text-area": BlockElement<{
    /** Where the field's own label sits. Above is the default. Inside draws it as a floating label in the field's box, which lifts onto the border while the field has focus or something in it. Raised keeps it on the border. It needs the label words. */
    labelplace?: "above" | "inside" | "raised";
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    value?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. Bare has no edge and no fill while it is empty, and a line under it once it has words, for a composer inside a panel or a small list of choices in a line of words. The edge comes back under a pointer, in use and for an error. It needs a placeholder, so an empty field can still be seen. */
    look?: "outlined" | "filled" | "underlined" | "bare";
    /** Names the field, drawn by the field itself, where labelplace says. Left out, name it with a field-label. */
    label?: string;
    /** A short example shown in the empty box. It is not the name of the field: a field-label names it. */
    placeholder?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** One line of typed input, such as a name or a search box. It is drawn filled, or with only a line under it, by brand settings: --field-surface is its fill, --field-border-width "0 0 1px 0" leaves only the line below, and --field-line is that line, which the check holds at 3 to 1. Its label is read aloud by screen readers. It validates what is typed with no code: required, an email or web address by its kind, at least or at most so many characters (minlength, maxlength) and digits only, and it says the invalid words. A rule the field cannot say itself, such as a second password that must match the first, is a constraint: the action names it in "must" (find "validate a field"). It raises change only when a person leaves the field or presses Enter. To filter or search as a person types, add the live-value behaviour and answer its value event. What goes in start and end stands inside the field's box: an icon, a unit such as a currency symbol as a text, or a button. For a password a person can show, keep the choice in local state, set kind with the match helper, and put a button in end that changes it. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-text-field": BlockElement<{
    name: string;
    /** What the field holds to start with. What a person types is kept until the page gives a new value. */
    value?: string;
    kind?: "text" | "email" | "search" | "tel" | "url" | "password";
    /** What the field asks for, so the browser can fill it in (WCAG 1.3.5). Use it for any field that asks about the person: their name, company, email or phone. Use one-time-code for a code sent to them: a phone then offers it from the message. A kind of email, tel, url or password already sets one. */
    autocomplete?: "name" | "given-name" | "family-name" | "organization" | "organization-title" | "email" | "tel" | "url" | "username" | "new-password" | "current-password" | "one-time-code" | "street-address" | "postal-code" | "country-name" | "off";
    /** The name of the field on the page. A field-hint or field-error with the same "for" is tied to it. */
    field?: string;
    /** The fewest characters that may be typed, such as 7 for a password. The browser refuses fewer when the form is sent, and says the invalid words. It needs them. */
    minlength?: number | `${number}`;
    /** The most characters that may be typed. The browser stops typing there. */
    maxlength?: number | `${number}`;
    /** Only the digits 0 to 9 may be typed, and a phone shows its number keys. For a code or a number that is not counted with, such as six digits with minlength and maxlength both 6. It needs the invalid words. */
    digits?: 'true' | 'false';
    /** Draws a code in one box for each digit, such as six for maxlength 6, up to 12. It is still one field: a paste lands whole, a phone offers the code from the message, the arrows and Backspace move as in any field, and a screen reader hears one field with one name. Give it autocomplete one-time-code. For the code as each digit is typed, add the live-value behaviour. */
    boxes?: 'true' | 'false';
    /** The shape of what is typed, such as "(###) ###-####" or "AA ## ##": # is a digit, A a letter, * either, and anything else is a mark the field puts in as a person types. What does not fit is left out, a paste lands in place, and the value sent is what was typed, with no marks. An unfinished one is refused with the invalid words. Say the shape in a field-hint or a placeholder. */
    mask?: string;
    /** A named way of writing what is typed. Thousands groups a number as the page's language does, such as 1,234,567.5, and sends it plain, as 1234567.5. For money, put the currency symbol as a text in start. */
    format?: "thousands";
    /** The "name" setting of a suggestions block whose choices the field offers as you type. */
    suggestions?: string;
    /** The field must be filled in before the form is sent. A brand may mark its label (--required-mark). */
    required?: 'true' | 'false';
    /** The field opens a list of choices, as a combobox's does: the brand's down symbol is drawn at its end, hidden from a screen reader, with room so typed words never run under it. */
    expands?: 'true' | 'false';
    density?: "compact" | "regular" | "roomy";
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    /** The words can be read, selected and copied, and not changed. Use it for a value a person may not edit, such as a key to copy. Disabled is for a control that cannot be used at all. */
    readonly?: 'true' | 'false';
    tap?: "compact" | "roomy";
    face?: "body" | "heading" | "code" | "display";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. Bare has no edge and no fill while it is empty, and a line under it once it has words, for a composer inside a panel or a small list of choices in a line of words. The edge comes back under a pointer, in use and for an error. It needs a placeholder, so an empty field can still be seen. */
    look?: "outlined" | "filled" | "underlined" | "bare";
    /** The label is read aloud and not drawn, so only the field shows, such as the two ends of a range under one title. The label is still required, and still names the field. A placeholder shows what goes in it. */
    labelunseen?: 'true' | 'false';
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    labelsize?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure";
    labelweight?: "regular" | "medium" | "semibold" | "bold" | "heavy";
    labelleading?: "tight" | "snug" | "snug-plus" | "normal" | "normal-plus" | "loose";
    gap?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    tracking?: "tight" | "normal" | "wide" | "wide-plus" | "wider";
    /** Where the label sits. Above is the default. Inside draws it as a floating label in the field's own box, which lifts onto the border while the field has focus or words, so the field is as tall as the brand draws it and the label is still a real label tied to it. Raised is inside with the label kept on the border, over an empty field too, so its placeholder shows. */
    labelplace?: "above" | "inside" | "raised";
    /** Names the field. Required, so a field can never be unlabelled. */
    label: string;
    /** A short example of what to type, shown in the empty field in a quieter colour. It is never the field's name: the label is. */
    placeholder?: string;
    /** What the person is told when what they typed does not fit the field: too short, not digits, or not an email or web address. The browser shows it on the field. Left out, the browser uses its own words. */
    invalid?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** A field for a time. It uses the browser's own time control. An iPhone zooms the page in when a person enters a field whose words are under 16px, so where size is smaller on a wide screen keep 16px on a phone, such as "lede md:small"; the check warns (IR535). */
  "ir-time-field": BlockElement<{
    /** Where the field's own label sits. Above is the default. Inside draws it as a floating label in the field's box, which lifts onto the border while the field has focus or something in it. Raised keeps it on the border. It needs the label words. */
    labelplace?: "above" | "inside" | "raised";
    /** The name of the field on the page. A field-label, field-hint or field-error with the same "for" is tied to it. */
    field: string;
    /** The name the value is sent under. */
    name: string;
    /** A time such as 09:30. */
    value?: string;
    min?: string;
    max?: string;
    /** The field must be filled in before the form is sent. */
    required?: 'true' | 'false';
    /** The control cannot be used. It stays in the Tab order and says why, in its reason. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    maxwidth?: "tiny" | "short" | "narrow" | "regular" | "wide" | "full";
    /** The field takes its whole maxwidth step in a row too, such as a 250px filter beside a button. Without it a field in a row is only as wide as what it holds, and maxwidth is only the most it may be. It still gets narrower where the row does. */
    fullwidth?: 'true' | 'false';
    /** This field's own look, in place of the brand's. Outlined has a line all round, filled has the brand's --field-filled-surface and a line under it, underlined has only the line under it. */
    look?: "outlined" | "filled" | "underlined";
    paddingblock?: "0" | "1" | "1-5" | "2" | "2-5" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "panel" | "8";
    size?: "small" | "small-plus" | "body" | "lede" | "lede-plus" | "title" | "title-plus" | "heading" | "display" | "figure" | `${string} ${string}`;
    /** Names the field, drawn by the field itself, where labelplace says. Left out, name it with a field-label. */
    label?: string;
    /** Why the control is disabled. Shown beside it and read out with it. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: string }>) => void;
  }>;
  /** A button that stays pressed or not pressed. It is also a star, favourite or bookmark that stays on. */
  "ir-toggle-button": BlockElement<{
    /** Whether it starts pressed. */
    pressed?: 'true' | 'false';
    /** Whether a pressed button shows a tick before its words. Tick is the default, so the state never rests on colour. Filled draws the filled form of icon in place of it while pressed, such as a filled star, with no tick: the icon set must have it as the name with -filled. With filled, wash and outline none hold pressed or not; with wash clear the filled symbol takes pressedtone, or the brand's --chosen-line or --pick-line. A star, amber when pressed with nothing behind it: icon star, mark filled, wash clear, outline none, icontone muted, pressedtone data-3, iconsize small, tap compact, iconalone. A thumbs-down, on a soft square when pressed: icon thumbs-down, mark filled, wash clear, outline none, icontone muted, pressedwash muted, iconsize tiny, tap compact, iconalone. Use none where the pressed state shows another way that is not colour alone, such as the heavier edge a segmented row draws round the pressed segment. */
    mark?: "tick" | "none" | "filled";
    /** A symbol drawn before the label, by name from the brand's icon set. It is hidden from a screen reader, which reads the label. */
    icon?: string;
    iconsize?: "tiny" | "small" | "regular" | "large" | "huge";
    icontone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    pressedtone?: "text" | "muted" | "secondary" | "action" | "accent" | "danger" | "success" | "warning" | "disabled" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    pressedwash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    density?: "compact" | "regular" | "roomy";
    /** The control cannot be used. It stays in the Tab order and says why, in its reason: beside it, or with iconalone in a box shown on focus, under a pointer or on a touch press. Not for a save under way: while the action a press runs is running, the button waits by itself. */
    disabled?: 'true' | 'false';
    tap?: "compact" | "roomy";
    controlsize?: "small" | "large";
    wash?: "muted" | "danger" | "clear" | "action" | "success" | "warning" | "scrim" | "solid" | "info" | "pale" | "data-1" | "data-2" | "data-3" | "data-4" | "data-5" | "data-6" | "data-7" | "data-8";
    outline?: "none" | "faint" | "strong" | "tone";
    /** With true and an icon, given by name or placed in it, only the icon shows. The label stays as the name a screen reader says, so it is still required. At the compact density, or with a tap step, the button is then a square of that height with no room round the icon, for a mark in a long list: never under 24px in any brand. */
    iconalone?: 'true' | 'false';
    /** A fuller name a screen reader says in place of the words shown, such as "Read more about pricing" on a button that shows "Read more". It must hold those words, so a person who speaks to their computer can say what they see. */
    spokenlabel?: string;
    /** A second line under the words, such as what a plan holds. It is read after the name, as the control's description. */
    description?: string;
    /** What the button says. */
    label: string;
    /** Why the control is disabled. Read out with it, and shown beside it, or on focus, hover or a touch press when only its icon is drawn. */
    reason?: string;
    onchange?: (event: CustomEvent<{ value: boolean }>) => void;
  }>;
  /** A video, with captions. */
  "ir-video": BlockElement<{
    /** The address of the video. A path on this site, or an https: address on a host in pictureHosts in inregister.json. */
    src: string;
    /** The address of a picture to show before it plays, by the same rule. */
    poster?: string;
    /** The address of a captions file, by the same rule. */
    captions?: string;
    cap?: "none" | "screen";
    fit?: "cover" | "contain";
    ratio?: "square" | "wide" | "classic" | "tall" | "portrait" | "logo";
    round?: "none" | "control" | "card" | "round" | "none-2" | "none-4" | "none-5";
    /** What a screen reader says. Required, because nothing else names it. */
    label: string;
    /** The name of the captions in the player. */
    captionslabel?: string;
  }>;
}

// React 17 types read the global `JSX`. React 18 and 19 types read `React.JSX`, which is added to below.
declare global {
  namespace JSX {
    interface IntrinsicElements extends BlockElements {}
    interface Element {}
    interface ElementClass {}
    interface ElementAttributesProperty {}
    interface ElementChildrenAttribute {}
    interface IntrinsicAttributes {}
    interface IntrinsicClassAttributes<T> {}
  }
}

/** True on React 17 types, where the `React.JSX` below would hide the global `JSX` unless it holds all of it. */
type Older = 'useId' extends keyof typeof import('react') ? false : true;
type GlobalIntrinsicElements = Older extends true ? globalThis.JSX.IntrinsicElements : {};
type GlobalElement = Older extends true ? globalThis.JSX.Element : {};
type GlobalElementClass = Older extends true ? globalThis.JSX.ElementClass : {};
type GlobalElementAttributesProperty = Older extends true ? globalThis.JSX.ElementAttributesProperty : {};
type GlobalElementChildrenAttribute = Older extends true ? globalThis.JSX.ElementChildrenAttribute : {};
type GlobalIntrinsicAttributes = Older extends true ? globalThis.JSX.IntrinsicAttributes : {};
type GlobalIntrinsicClassAttributes<T> = Older extends true ? globalThis.JSX.IntrinsicClassAttributes<T> : {};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends BlockElements, GlobalIntrinsicElements {}
    interface Element extends GlobalElement {}
    interface ElementClass extends GlobalElementClass {}
    interface ElementAttributesProperty extends GlobalElementAttributesProperty {}
    interface ElementChildrenAttribute extends GlobalElementChildrenAttribute {}
    interface IntrinsicAttributes extends GlobalIntrinsicAttributes {}
    interface IntrinsicClassAttributes<T> extends GlobalIntrinsicClassAttributes<T> {}
  }
}

export {};
