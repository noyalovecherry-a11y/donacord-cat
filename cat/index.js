(() => {
  const { React, ReactNative: RN } = vendetta.metro.common;
  const h = React.createElement;
  const ONEKO = "endcord.oneko";
  const W = 85, H = 75;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ART = {
    walk1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAADwCAYAAADIOTsjAAAECElEQVR42u3dMWobQRiG4W9DOhepFVKYdGnTG5xLuDG+gsGNDqHG4CsYN75EDG7TpwsuQnSC1E6TItVuYDS7O6PnaYUStJJffqGf2SE07fHh+XXs8YvLs8FV8vmo9fl44xIDAgIICCAggIAACAggIMCavHUJ0vTv+Nc3V0XPn2KPZN3v/5TSz8fU+28CAXyFAQQEEBBAQAAEBBAQIPZAmM3UHkCcN5KW93xMIICvMICAAAgIICCAgAACAhB7IGSe8ySou6djAgEEBBAQAAEBBAQQEEBAAGIPhL/2293o45vdNj3vMfT+/phAAF9hAAEBEBBAQAABAQQEiD0QSBt7CL1fXxMI4CsMgIAAAgIICCAggIAAxB4IaWOPofU9ktb3OEwggIAAAgIICICAAAICCAgQeyB0w3kerp8JBBAQQEAAAQEQEEBAAAEBBARAQAABAQQEEBBAQAAEBBAQIM4D+cfjw/Pr2OMXl2eDt2m99k+nRc/fnL94/SYQwFcYAAEBBAQQEEBAAAQEOIxh6T2P65ur0eff3d6n5z2R0uuTpfccPn0dffjk5N3o47+/fc6a9ySO/fVP/f2ZQABfYQABAQQEEBAAAQEEBEhX54HU3mOYer7zRBb2/YvXbwIBEBBAQAABAQQEQEAAAQHivjA5wHkE9jzABAIICCAgAAICCAggIICAACT5jz2Qtd+3BDCBAAICCAiAgAACAggIICAASZJh6T0Q5320vYezfzotev7m/KXp96f111/692cCAXyFAQQEEBBAQAAEBBAQIO4LE3scc9lvd0XP3+y2q95jqP36lt7jWPr1mUAAAQEEBBAQAAEBBAQQECBdnQeSzs8Lqb2n4b45dX14/7Ho+T9//ej6+tT++zGBAAICCAggIICAAAgIICBAnAeS9Zy3YU8jTe95lO5x1P730/iehwkEEBBAQAABARAQQEAAAQFiDyTO0+Awau9h2PMwgQACAggIICAAAgIICCAgQNwXJu67AtN7GqWW3vMwgQACAggIICAAAgIICCAgQJwHksP9jl17j4TY4+h4T8MEAggIICAAAgIICCAggIAAsQcCJLHnYQIBBAQQEEBAAAQEEBBAQIDYA8l8v8NPnRfivjFgAgEEBBAQAAEBBAQQEEBAgNgDSQ/nNdgTARMIICCAgAAICCAggIAAAgLEHghUd3d7H3s6JhBAQAAEBBAQQEAAAQEQECD2QGLPofT/n2IPAxMIICCAgAACAggIgIAAAgLEHgiZY08jle+bc+zXBxMIICCAgAACAiAggIAAAgLEHgixh+D6mEAABAQQEEBAAAEBBARAQIBZHf1v7LXPw2h9j8H1wQQCCAggIICAAAICICCAgAAAAAAAAAAAADCrPyNm8NrADTg8AAAAAElFTkSuQmCC",
    walk2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAADwCAYAAADIOTsjAAAEHUlEQVR42u3dMU4bQRiG4W+jdBSpHaVA6dKmRyKXoEFcAYnGh3CDxBUQDZcIEm36dBFFFJ8gNWlSe4thvDOzz9NaBnkNr/6Vf42n0LXHh+fXQ49fXJ5NrpK/j1p/H+9cYkBAAAEBBAQQEAABAQQEaMl7lyBdf45/fXNV9Pw59kjafv/nlP59zL3/JhDALQwgIICAAAICICCAgACxB8LRzO0BxHkj6XnPxwQCuIUBBARAQAABAQQEEBCA2AMhxzlPgrp7OiYQQEAAAQEQEEBAAAEBBAQg9kD4b7/dHXx8s9tm5D2G0d8fEwjgFgYQEAABAQQEEBBAQIDYA4H0sYcw+vU1gQBuYQAEBBAQQEAAAQEEBCD2QEgfewy975H0vsdhAgEEBBAQQEAABAQQEEBAgNgDYRjO83D9TCCAgAACAggIgIAAAgIICCAgAAICCAggIICAAAICICCAgABxHgjD2D+dFj1/c/7i9ZtAALcwAAICCAggIICAAAgI8Dam0h/w+PD8WvL8i8uzac1vwNz1u765StN7Dl++H3z45OTDwcf//vialvck1v76727vTSCAWxhAQAABAQTEJQAEBBAQIOOcB1J7T2Hu5699T6R5P795/SYQAAEBBAQQEEBAAAQEEBBAQAABAQQEQEAAAQEEBBAQAAEBcrzzQFL5eyWc9wEmEEBAAAQEEBBAQAABARAQ4E1Mtb/3xR5Iqn5vTun7U2r/dFr0/M35S9fvT++vv/T/0wQCuIUBBAQQEEBAAAQEEBAgqzoPJPY4Xpf8/fvtruj5m9226T2G2q9v6T2OpV+fCQQQEEBAAAEBEBBAQAABAboy1T6PovXzQGrvaSx9XsfoPn38XPT8339+DX19av//mUAAAQEEBBAQQEAABAQQECCrOg9kbg9ibg+j9HPq1r9XhRTteZTucdT++el8z8MEAggIICCAgAAICCAggIAAGeo8kCy8ZzH3OXecx0Gc52ECAdzCAAICICCAgAACAggIQI5wHkh8rwpZ755GqaX3PEwggIAAAgIICICAAAICCAiQVZ0HksLzQmJPhPS7x9H6noYJBBAQQEAABAQQEEBAAAEB4jyQtHOeQe09ErDnYQIBBAQQEEBAAAQEEBBAQIDYA0kLn8PP7Yk4LwRMIICAAAICICCAgAACAggIEHsgGeG8BnsiYAIBBAQQEAABAQQEEBBAQIDYA4Hq7m7vY0/HBAIICICAAAICCAggIAACAsQeSOw5lP7+OfYwMIEAAgIICCAggIAACAggIEDsgWSM741xfdZ9fTCBAAICCAggIAACAggIICBA7IFklD2IUr3vUbg+mEAAAQEEBBAQQEAABAQQEKAbk0uwrNp7ELX3OFwfEwiAgAACAggIICAAAgIICAAAAAAAAAAAAG/qH8Bz8TAcN4PBAAAAAElFTkSuQmCC",
    sit: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAADwCAYAAADIOTsjAAAD/0lEQVR42u3dMWobQRSA4bdBnYvUCilMurTpDc4l3BhdQaBGh1Bj8BWMGl0iBrXu0wUXITpBaqVJk2YnMBrvzOz3tcs62ZX4mUWP2SFo2mF/PI8dv7u/Gdwl349S3493bjEgIICAAAICCAiAgAACAtRk4RZE07/jrzerrPNTzJHU/fmn5H4/Up+/FQjgEQYQEEBAAAEBEBBAQIAwB8KbSc0BhP1GouU5HysQwCMMICAAAgIICCAggIAAhDkQ4m32k6DsnI4VCCAggIAACAggIICAAAICEOZA+Ou03Y0eX+620fMcQ++fjxUI4BEGEBAAAQEEBBAQQECAMAcC0cYcQu/31woE8AgDICCAgAACAggIICAAYQ6EaGOOofU5ktbnOKxAAAEBBAQQEAABAQQEEBAgzIHQDft5uH9WIICAAAICCAiAgAACAggIICAAAgIICCAggIAAAgIgIICAAGE/ELpxer7OOn95++r6rUAAjzAAAgIICCAggIAACAhwGYNbMK3D/ngeO77erKLqOYfP30YPX129Hz3+++VL1DwnMffrf3x4sgIBPMIAAgIICCAgbgEgIICAAGE/EGbi+1fXbwUCICCAgAACAggIgIAAAgIICCAggIAACAggIICAAAICICCAgAACAggIICAAAgIICCAggIAA/GtwC+p22B/PY8fXm9Wk/7/T83XW+cvb16Y/n9av//HhafT43f3NYAUCeIQBBAQQEEBAAAQEEBCgGQu3oG+n7S7r/OVuW/UcQ+nrm3qOY+rrswIBBAQQEEBAAAQEEBBAQICwHwhxqf0+UqbeD2RqHz98yjr/568fXd+f3P0+rEAAjzCAgAACAiAggIAAAgKEORCilfe6RONzHrlzHKX/fjQ+52EFAggIICCAgAAICCAggIAAYQ4kLrffRenfsc15EOY8rEAAAQEEBBAQAAEBBAQQEKAPi6h8DiL190v/Dm7Og8iY08hV+xyUFQggIICAAAICCAiAgAACAkRXcyDhvS2E/TisQAAEBBAQQEAAAQEQEEBAgGhgDqT0nITf2cEKBBAQAAEBBAQQEEBAAAQEiC72A0nNkUz9XhjACgQQEEBAAAEBBARAQAABAaKTOZDUnMXU71VJ/fuAFQggIICAAAgIICCAgAACAoQ5kCqUniNh3ryXyAoEEBBAQAABARAQQEAAAQHCHEi0sl8IYAUCCAggIAACAggIICCAgABhDuQicudEemcOBisQQEAABAQQEEBAAAEBEBAgOnkvzNzfu5E7B9P6HEnqvSzmZKxAAAEBEBBAQAABAQQEEBCA/za4BTHrOZKofA6o9PXNfQ7JCgQQEEBAAAEBEBBAQAABAQAAAAAAAAAAoDp/ANKG2wSz4p25AAAAAElFTkSuQmCC",
    blink: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAADwCAYAAADIOTsjAAADxUlEQVR42u3dMWobQRiG4W+DLqGQIuQehpzCjdEVBGp0CDUGX8Go0SkCukdIEaJjKE1IuRMyWu3O6HlaYRutzMu/6Gd2CE07Hc/XsdefX54GV8n/x1T/Hx9cYkBAAAEBBAQQEAABAQQEWJKVS5Cmv8ff7jZVP19ij2TZn39J7f9H6fM3gQBuYQABAQQEEBAAAQEEBIg9EO6mtAcQ542k5T0fEwjgFgYQEAABAQQEEBBAQABiD4Tc5zwJpt3TMYEAAgIICICAAAICCAggIACxB8Ifl/1h9PX1YZ+e9xh6/3xMIIBbGEBAAAQEEBBAQAABAWIPBNLGHkLv19cEAriFARAQQEAAAQEEBBAQgNgDIW3sMbS+R9L6HocJBBAQQEAAAQEQEEBAAAEBYg+EbjjPw/UzgQACAggIICAAAgIICCAggIAACAggIICAAAICCAiAgAACAggIICCAgAAICCAggIAAAgIgIMDNDS7BvE7H83Xs9e1u4yIxm7fXdxMI4BYGEBBAQAABcQkAAQEEBBAQQEAABAQQEEBAAAEBBARAQID7WrkEjLl8+zzr319//eH9m0AAtzAAAgIICCAggIAAAgIQeyCk+z0E798EAggIICAAAgIICCAggIAA/DW4BMt2Op6vY69vdxsXif/29vo++vrzy9NgAgHcwgACAggIICAAAgIICBDngbAIl/2h6ufXh7335/2ZQAABAQQEEBBAQAAEBBAQIM4DIdXnfZQ8+nkgnz5+qfr5n7++x3kfJhDALQwgIICAAAgIICCAgACxB0I81yUz73nU7nFM/fvT+J6HCQQQEEBAAAEBEBBAQAABAWIPJLc772Lq77HteRB7HiYQQEAAAQEEBEBAAAEBBATowyoL34Mo/f6pvwe350Eq9jRqLX0PygQCCAggIICAAAICICCAgADpag8knttCnMdhAgEQEEBAAAEBBARAQAABAdLAHsjUexK+ZwcTCCAgAAICCAggIICAAAgIkC7OAyntkcz9XBjABAIICCAggIAAAgIgIICAAOlkD6S0ZzH3c1VKfx8wgQACAggIgIAAAgIICCAgQOyBLMLUeyQ8Ns8lMoEAAgIICCAgAAICCAggIEDsgaSV80IAEwggIICAAAgIICCAgAACAsQeyE3U7on0zh4MJhBAQAAEBBAQQEAAAQEQECCdPBfm0Z+7UbsH0/oeSem5LPZkTCCAgAAICCAggIAAAgIICMA/G1yCPPQeSRa+BzT1+3v0PSQTCCAggIAAAgIgIICAAAICAAAAAAAAAADA4vwGn+HG1L4xTRIAAAAASUVORK5CYII=",
    held: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAADwCAYAAADIOTsjAAAD20lEQVR42u3dMY7aUBSG0d/RdFOkpps2bXqkWQUNYgtINCyCBoktIBo2kZFos4jpWEFqpkmVwlZkwH7P57QWUTDo07Xm6tGEop1Pl1vb9cVy3rhLvh+P+n58c4sBAQEEBBAQQEAABAQQEGBMXtyCFP13/PVm1ev1XeyRjPvz79L3+9H1+ZtAAI8wgIAAAgIICICAAAICxB4IT9O1BxDnjaTkPR8TCOARBhAQAAEBBAQQEEBAAGIPhDznPAkeu6djAgEEBBAQAAEBBAQQEEBAAGIPhL+u213r9dlum5r3GGr/fEwggEcYQEAABAQQEEBAAAEBYg8EUsYeQu331wQCeIQBEBBAQAABAQQEEBCA2AMhZewxlL5HUvoehwkEEBBAQAABARAQQEAAAQFiD4RqOM/D/TOBAAICCAggIAACAggIICCAgAAICCAggIAAAgIICICAAAICxHkgVOP68dbr9bP3T+/fBAJ4hAEQEEBAAAEBBARAQID7aNyCYZ1Pl1vb9fVmlVHvOfz41Xr59fV76/U/v39mzHsSU3//h/3RBAJ4hAEEBBAQQEDcAkBAAAEB4jwQpqFrz8H7N4EACAggIICAAAICCAiAgAACAggIICAAAgIICCAggIAAAgIgIICAAAICCAiAgAACAggIICDABDVuwbidT5db2/X1ZjXo/+/68dbr9bP3z6I/n9Lf/2F/bL2+WM4bEwjgEQYQEEBAAAEBEBBAQIBivLgFdbtud71eP9ttR73H8Oj3N/Qex9DvzwQCCAggIICAAAgIICCAgABxHgip5bwPytb3vA8TCOARBhAQQEAABAQQEEBAgDgPBDKN80BS+Z6HCQQQEEBAAAEBEBBAQAABAWIPhDjvg1Sw52ECAQQEEBBAQAAEBBAQQECA2AOBJxn6PI+uPY2+ht7zMIEAAgIICCAgAAICCAggIEDsgWQ8522k8L+zU7bav18mEEBAAAEBBAQQEAABAQQEiD2QjOd3Vbr+fXsiYAIBBAQQEEBAAAEBEBBAQIDYA5mEvueRgAkEEBAAAQEEBBAQQEAABASIPZDUcB4JmEAAAQEQEEBAAAEBBARAQIDYA7mL2vc4Dvtj7LFgAgEEBBAQAAEBBAQQEEBAgNgDGYHFct5kwN9l6bsnMfU9DHsoJhAAAQEEBBAQQEAAAQEQECD2QHKfPZE8+HdhwAQCICCAgAACAggIgIAAAgLEHkimsGcy9j2SrvM6Uvl5JGPfQzKBAAICICCAgAACAggIICAA/6FxC4b16D2Rse8pTP39m0AAAQEQEEBAAAEBBARAQAAAAAAAAAAAAPjHFz0ivbPTvcr4AAAAAElFTkSuQmCC"
  };

  let unpatches = [];
  let timer = null;
  let startedOneko = false;
  let attached = false;

  function Cat(props) {
    const [area, setArea] = React.useState(null);
    const [, redraw] = React.useState(0);
    const cat = React.useRef({ x: 20, y: 0, vy: 0, dir: 1, held: false, sit: 0, tick: 0, startX: 0, startY: 0 }).current;
    const size = React.useRef(null);
    size.current = area;
    // "gap" keeps the floating cat walking above the message box
    const floorOf = (a) => Math.max(0, a.height - H - props.gap);

    React.useEffect(() => {
      const loop = setInterval(() => {
        const a = size.current;
        if (!a) return;
        const maxX = Math.max(0, a.width - W);
        const floor = floorOf(a);
        cat.tick++;
        if (!cat.held) {
          if (cat.y < floor) {
            cat.vy += 4;
            cat.y = Math.min(floor, cat.y + cat.vy);
          } else {
            cat.y = floor;
            cat.vy = 0;
            if (cat.sit > 0) cat.sit--;
            else {
              cat.x += cat.dir * 5;
              if (cat.x >= maxX) cat.dir = -1;
              if (cat.x <= 0) cat.dir = 1;
              if (Math.random() < 0.012) cat.sit = 40 + Math.floor(Math.random() * 40);
            }
          }
        }
        cat.x = clamp(cat.x, 0, maxX);
        redraw((n) => n + 1);
      }, 80);
      return () => clearInterval(loop);
    }, []);

    const pan = React.useRef(null);
    if (!pan.current) {
      const release = () => { cat.held = false; cat.vy = 0; cat.sit = 0; };
      pan.current = RN.PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => { cat.held = true; cat.startX = cat.x; cat.startY = cat.y; },
        onPanResponderMove: (event, g) => {
          const a = size.current;
          if (!a) return;
          if (Math.abs(g.vx) > 0.1) cat.dir = g.vx < 0 ? -1 : 1;
          cat.x = clamp(cat.startX + g.dx, 0, a.width - W);
          cat.y = clamp(cat.startY + g.dy, 0, a.height - H);
          redraw((n) => n + 1);
        },
        onPanResponderRelease: release,
        onPanResponderTerminate: release,
      });
    }

    let pose = "walk1";
    if (cat.held) pose = "held";
    else if (area && cat.y >= floorOf(area) && cat.sit > 0) pose = cat.sit % 30 < 2 ? "blink" : "sit";
    else if (cat.tick % 4 >= 2) pose = "walk2";

    return h(RN.View, {
      pointerEvents: "box-none",
      style: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
      onLayout: (e) => setArea(e.nativeEvent.layout),
    }, area && h(RN.View, {
      ...pan.current.panHandlers,
      style: { position: "absolute", left: cat.x, top: cat.y, width: W, height: H },
    }, h(RN.Image, {
      source: { uri: ART[pose] },
      fadeDuration: 0,
      style: { width: W, height: H, transform: [{ scaleX: cat.dir }] },
    })));
  }

  function Settings() {
    return h(RN.View, { style: { height: 500 } },
      h(RN.Text, { style: { color: "#999", textAlign: "center", padding: 12 } },
        attached ? "Floating cat: on" : "Floating cat: not attached. Drag me here instead."),
      h(Cat, { gap: 24 }));
  }

  // Endcord draws its floating things (like oneko) in one layer above the app.
  // When it draws that layer, add our cat to the list. Nothing else is changed.
  function addToLayer(args) {
    try {
      const props = args[1];
      const Boundary = vendetta.ui.components.ErrorBoundary;
      if (!props || props.pointerEvents !== "box-none" || props.style !== RN.StyleSheet.absoluteFill) return;
      const list = props.children;
      if (!Array.isArray(list) || !list.length || !list.every((c) => c && c.type === Boundary)) return;
      attached = true;
      // Never add a second cat, even if the plugin was loaded twice
      if (list.some((c) => c.key === "walking-cat")) return;
      // If we only switched oneko on to get the layer drawn, keep it hidden
      const others = startedOneko ? list.filter((c) => c.key !== "oneko") : list;
      args[1] = { ...props, children: [...others, h(Boundary, { key: "walking-cat" }, h(Cat, { gap: 90 }))] };
      return args;
    } catch (e) {
      vendetta.logger.error("Walking Cat could not join the layer", e);
    }
  }

  // Makes Endcord redraw its floating layer
  function redrawLayer() {
    const api = window.bunny && window.bunny.endcord;
    if (!api) return false;
    const oneko = api.getPlugin(ONEKO);
    if (api.isRunning(ONEKO)) api.stop(ONEKO);
    else startedOneko = true;
    Promise.resolve(api.start(oneko)).catch((e) => vendetta.logger.error("Walking Cat: redraw failed", e));
    return true;
  }

  return {
    onLoad() {
      const runtime = vendetta.metro.findByProps("jsx", "jsxs", "Fragment");
      unpatches = [
        vendetta.patcher.before("jsx", runtime, addToLayer),
        vendetta.patcher.before("jsxs", runtime, addToLayer),
      ];
      // Wait so Endcord's own plugins finish starting first
      timer = setTimeout(() => {
        try {
          if (!redrawLayer()) vendetta.ui.toasts.showToast("Walking Cat: this app has no floating layer");
        } catch (e) {
          vendetta.logger.error("Walking Cat: redraw failed", e);
        }
      }, 4000);
    },
    onUnload() {
      clearTimeout(timer);
      unpatches.forEach((u) => u());
      unpatches = [];
      attached = false;
      try {
        const api = window.bunny && window.bunny.endcord;
        if (api && startedOneko) api.stop(ONEKO);
        else if (api) redrawLayer();
      } catch (e) {
        vendetta.logger.error("Walking Cat: cleanup failed", e);
      }
      startedOneko = false;
    },
    settings: Settings,
  };
})()
