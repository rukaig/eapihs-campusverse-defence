// Shared helpers for the paper-part 3D sets. All visible strings are supplied
// by content.js; these helpers only place geometry and theme-aware materials.
// The defence presentation is deliberately formal: no mascot characters,
// speech bubbles, or humanoid props are placed in the scroll stage. These
// inert stubs keep the scene factories unchanged while removing the visuals.
function inertGroup(engine, name) {
  const group = engine?.THREE ? new engine.THREE.Group() : null;
  if (group) group.name = name;
  return group;
}

export function formalCompanion(id = "moss", engine = null) {
  const group = inertGroup(engine, `formal-companion-${id}`);
  return {
    id,
    name: id,
    species: "",
    tagline: "",
    group,
    head: null,
    setMood() {},
    getMood: () => "idle",
    say() {},
    walkTo() {},
    update() {},
    getState: () => ({
      id,
      mood: "idle",
      position: group ? group.position.toArray().map(value => Number(value.toFixed(3))) : [],
      bubbleVisible: false,
      walking: false,
      formal: true
    }),
    dispose() {
      group?.removeFromParent();
    }
  };
}

export function formalProp(id = "pawn", engine = null) {
  const group = inertGroup(engine, `formal-prop-${id}`);
  return {
    id,
    name: id,
    note: "",
    group,
    update() {},
    getState: () => ({
      id,
      position: group ? group.position.toArray().map(value => Number(value.toFixed(3))) : [],
      formal: true
    }),
    dispose() {
      group?.removeFromParent();
    }
  };
}

export function surface(engine, role, options = {}) {
  const material = new engine.THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.64,
    metalness: 0.03,
    ...options
  });
  engine.trackMaterial(material, role);
  return material;
}

export function flat(engine, role, options = {}) {
  const material = new engine.THREE.MeshBasicMaterial({ color: 0xffffff, ...options });
  engine.trackMaterial(material, role);
  return material;
}

export function addShape(kit, parent, shape, surfaceMaterial, position, scale, rotation) {
  const object = kit.mesh(shape, surfaceMaterial, position, scale, rotation);
  parent.add(object);
  return object;
}

export function addLabel(kit, parent, title, subtitle, position, scale = [1.85, 0.48, 1]) {
  const tag = kit.label(title, subtitle);
  tag.sprite.position.set(position[0], position[1], position[2]);
  tag.sprite.scale.set(scale[0], scale[1], scale[2]);
  parent.add(tag.sprite);
  return tag;
}

export function addCompanion(engine, kit, parent, id, position, scale = 1.0, mood = "idle") {
  const companion = formalCompanion(id, engine);
  if (companion.group) {
    companion.group.position.set(position[0], position[1], position[2]);
    companion.group.scale.setScalar(scale);
    parent.add(companion.group);
  }
  return companion;
}

export function addProp(engine, kit, parent, id, position, scale = 0.7) {
  const prop = formalProp(id, engine);
  if (prop.group) {
    prop.group.position.set(position[0], position[1], position[2]);
    prop.group.scale.setScalar(scale);
    parent.add(prop.group);
  }
  return prop;
}

export function wireReactions(companions, reactions = []) {
  const fired = new Set();

  function setLocalProgress(progress) {
    reactions.forEach((reaction, index) => {
      if (progress < reaction.threshold || fired.has(index)) return;
      fired.add(index);
      const companion = companions[reaction.companion];
      if (!companion) return;
      companion.setMood(reaction.mood);
      companion.say(reaction.text);
    });
  }

  function reset() {
    fired.clear();
  }

  return { setLocalProgress, reset };
}

export function baseGroup(engine, section, camera) {
  const group = new engine.THREE.Group();
  group.name = `scene-${section.id}`;
  group.userData.camera = camera;
  return group;
}
