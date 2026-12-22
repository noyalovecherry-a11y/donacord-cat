"""donacord-cat: a small cat that walks along the bottom of the chat."""

import curses
import logging
import threading
import time

EXT_NAME = "Cat"
EXT_VERSION = "0.1.0"
EXT_DONACORD_VERSION = "1.6.1"
EXT_DESCRIPTION = "A cat that walks along the bottom of the chat. You can grab and drop it."
EXT_SOURCE = "https://github.com/noyalovecherry-a11y/donacord-cat"
EXT_COMMAND_ASSIST = (
    ("cat grab - pick up the cat", "cat grab"),
    ("cat drop - drop the cat", "cat drop"),
    ("cat hide - hide the cat", "cat hide"),
    ("cat show - show the cat", "cat show"),
)

logger = logging.getLogger(__name__)

TICK = 0.2   # seconds between animation frames
WIDTH = 9    # width of the widest sprite line
HELD_HEIGHT = 5   # how many rows above the floor a grabbed cat hangs

# (facing right, facing left), each with two walking frames
WALK = (
    ((r"   /\_/\ ", r"~_( o.o )", r"  /    \ "),
     (r"   /\_/\ ", r"-_( o.o )", r"   |  |  ")),
    ((r" /\_/\   ", r"( o.o )_~", r" /    \  "),
     (r" /\_/\   ", r"( o.o )_-", r"  |  |   ")),
)
HELD = (
    (r"  /\_/\  ", r" ( O.O ) ", r'  " | "  '),
    (r"  /\_/\  ", r" ( >.< ) ", r'  | " |  '),
)


class Extension:
    def __init__(self, app):
        self.app = app
        self.visible = True
        self.state = "walk"   # walk, held or fall
        self.x = 0
        self.height = 0       # rows above the floor
        self.speed = 0        # falling speed
        self.direction = 1
        self.frame = 0
        self.thread = None

    def on_main_start(self):
        self.thread = threading.Thread(target=self.animate, daemon=True)
        self.thread.start()

    def animate(self):
        while getattr(self.app, "run", True):
            time.sleep(TICK)
            if not self.visible:
                continue
            try:
                self.step()
                self.redraw()
            except Exception:
                logger.error("Cat animation failed, stopping it", exc_info=True)
                return

    def step(self):
        self.frame += 1
        if self.state == "walk":
            self.x += self.direction
        elif self.state == "fall":
            self.speed += 1
            self.height = max(0, self.height - self.speed)
            if self.height == 0:
                self.state = "walk"
                self.speed = 0

    def redraw(self):
        """Redraw the chat, which calls on_chat_draw and puts the cat on top"""
        tui = self.app.tui
        with tui.lock:
            if not tui.disable_drawing:
                tui.draw_chat()

    def on_chat_draw(self):
        if not self.visible:
            return
        tui = self.app.tui
        with tui.lock:
            win = tui.win_chat
            height, width = win.getmaxyx()
            if height < 3 or width < WIDTH + 2:
                return

            right = width - WIDTH - 1
            if self.x >= right:
                self.x, self.direction = right, -1
            elif self.x <= 0:
                self.x, self.direction = 0, 1

            if self.state == "held":
                sprite = HELD[self.frame % 2]
            else:
                sprite = WALK[0 if self.direction > 0 else 1][self.frame % 2]

            top = max(0, height - 3 - self.height)
            for row, line in enumerate(sprite):
                try:
                    win.addstr(top + row, self.x, line, curses.color_pair(0) | curses.A_BOLD)
                except curses.error:
                    pass
            win.noutrefresh()
            tui.need_update.set()

    def on_execute_command(self, command_text, chat_sel, tree_sel):
        words = command_text.strip().lower().split()
        if not words or words[0] != "cat":
            return False
        action = words[1] if len(words) == 2 else ""

        if action == "grab":
            self.visible = True
            self.state = "held"
            self.height = HELD_HEIGHT
            self.speed = 0
        elif action == "drop" and self.state == "held":
            self.state = "fall"
        elif action == "drop":
            self.app.update_extra_line("Grab the cat first: cat grab")
        elif action == "hide":
            self.visible = False
        elif action == "show":
            self.visible = True
        else:
            self.app.update_extra_line("Use: cat grab, cat drop, cat hide or cat show")
        self.redraw()
        return True
