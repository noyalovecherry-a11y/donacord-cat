(() => {
  const { React, ReactNative: RN } = vendetta.metro.common;
  const h = React.createElement;
  const SIZE = 64;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let unpatch = null;
  let active = true;

  // A cat that walks along the bottom of its area and can be dragged.
  function Cat(props) {
    const gap = props.gap === undefined ? 24 : props.gap;
    const [area, setArea] = React.useState(null);
    const [, redraw] = React.useState(0);
    const cat = React.useRef({ x: 20, y: 0, vy: 0, dir: 1, held: false, startX: 0, startY: 0 }).current;
    const size = React.useRef(null);
    size.current = area;

    React.useEffect(() => {
      const timer = setInterval(() => {
        const a = size.current;
        if (!a || !active) return;
        const maxX = Math.max(0, a.width - SIZE);
        const floor = Math.max(0, a.height - SIZE - gap);
        if (!cat.held) {
          if (cat.y < floor) {
            cat.vy += 3;
            cat.y = Math.min(floor, cat.y + cat.vy);
          } else {
            cat.y = floor;
            cat.vy = 0;
            cat.x += cat.dir * 3;
            if (cat.x >= maxX) cat.dir = -1;
            if (cat.x <= 0) cat.dir = 1;
          }
        }
        cat.x = clamp(cat.x, 0, maxX);
        redraw((n) => n + 1);
      }, 50);
      return () => clearInterval(timer);
    }, []);

    const pan = React.useRef(null);
    if (!pan.current) {
      const release = () => { cat.held = false; cat.vy = 0; };
      pan.current = RN.PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => { cat.held = true; cat.startX = cat.x; cat.startY = cat.y; },
        onPanResponderMove: (event, g) => {
          const a = size.current;
          if (!a) return;
          if (g.dx) cat.dir = g.vx < 0 ? -1 : 1;
          cat.x = clamp(cat.startX + g.dx, 0, a.width - SIZE);
          cat.y = clamp(cat.startY + g.dy, 0, a.height - SIZE);
          redraw((n) => n + 1);
        },
        onPanResponderRelease: release,
        onPanResponderTerminate: release,
      });
    }

    return h(RN.View, {
      pointerEvents: "box-none",
      style: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999 },
      onLayout: (e) => setArea(e.nativeEvent.layout),
    }, area && h(RN.View, {
      ...pan.current.panHandlers,
      style: { position: "absolute", left: cat.x, top: cat.y, width: SIZE, height: SIZE, alignItems: "center", justifyContent: "center" },
    }, h(RN.Text, {
      style: { fontSize: 46, transform: [{ scaleX: cat.dir > 0 ? -1 : 1 }] },
    }, cat.held ? "\u{1F640}" : "\u{1F408}")));
  }

  // Shown when you open the plugin's settings: a place to play with the cat.
  function Settings() {
    return h(RN.View, { style: { height: 500 } },
      h(RN.Text, { style: { color: "#999", textAlign: "center", padding: 12 } }, "Drag the cat, then let go"),
      h(Cat));
  }

  return {
    onLoad() {
      active = true;
      // Put the cat on top of the chat box, where you type.
      try {
        const chatBar = vendetta.metro.findByName("ChatInputGuardWrapper", false);
        if (!chatBar || !chatBar.default) {
          vendetta.ui.toasts.showToast("Walking Cat: couldn't find the chat box");
          return;
        }
        unpatch = vendetta.patcher.after("default", chatBar, (args, ret) =>
          h(RN.View, null,
            h(RN.View, {
              pointerEvents: "box-none",
              style: { position: "absolute", left: 0, right: 0, bottom: "100%", height: 300, zIndex: 9999 },
            }, h(Cat, { gap: 0 })),
            ret));
      } catch (e) {
        vendetta.logger.error("Could not add the cat to the chat", e);
        vendetta.ui.toasts.showToast("Walking Cat: couldn't attach to the chat");
      }
    },
    onUnload() {
      active = false;
      if (unpatch) unpatch();
      unpatch = null;
    },
    settings: Settings,
  };
})()
