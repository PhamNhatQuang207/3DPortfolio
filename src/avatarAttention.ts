// Mutable flag read every frame by the avatar scene: true while a contact control is hovered/focused,
// so the avatar leans in. A plain object avoids re-rendering the Canvas tree.
export const avatarAttention = { active: false };

export const attentionHandlers = {
  onPointerEnter: () => { avatarAttention.active = true; },
  onPointerLeave: () => { avatarAttention.active = false; },
  onFocus: () => { avatarAttention.active = true; },
  onBlur: () => { avatarAttention.active = false; },
};
