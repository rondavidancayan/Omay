package zombie.core.textures;

import java.util.ArrayList;
import zombie.GameTime;
import zombie.IndieGL;
import zombie.characters.IsoGameCharacter;
import zombie.characters.IsoPlayer;
import zombie.core.Core;
import zombie.core.PerformanceSettings;
import zombie.core.SpriteRenderer;
import zombie.core.utils.ImageUtils;
import zombie.debug.DebugLog;
import zombie.iso.IsoCamera;
import zombie.iso.IsoGridSquare;
import zombie.iso.IsoUtils;
import zombie.iso.PlayerCamera;
import zombie.iso.sprite.IsoCursor;
import zombie.network.GameServer;
import zombie.network.ServerGUI;
import zombie.util.Type;

public final class MultiTextureFBO2 {
    private final float[] zoomLevelsDefault = new float[]{
        2.5F, 2.25F, 2.0F, 1.75F, 1.5F, 1.25F, 1.0F, 0.75F, 0.5F, 0.35F, 0.25F, 0.18F
    };
    private float[] zoomLevels;
    public TextureFBO Current;
    public volatile TextureFBO FBOrendered = null;
    public final float[] zoom = new float[4];
    public final float[] targetZoom = new float[4];
    public final float[] startZoom = new float[4];
    private float zoomedInLevel;
    private float zoomedOutLevel;
    public final boolean[] bAutoZoom = new boolean[4];
    public boolean bZoomEnabled = true;

    public MultiTextureFBO2() {
        for (int i = 0; i < 4; ++i) {
            this.zoom[i] = this.targetZoom[i] = this.startZoom[i] = 1.0F;
        }
    }

    public int getWidth(int playerIndex) {
        return (int)((float)IsoCamera.getScreenWidth(playerIndex) * this.zoom[playerIndex] * ((float)Core.TileScale / 2.0F));
    }

    public int getHeight(int playerIndex) {
        return (int)((float)IsoCamera.getScreenHeight(playerIndex) * this.zoom[playerIndex] * ((float)Core.TileScale / 2.0F));
    }

    public void setTargetZoom(int playerIndex, float target) {
        if (this.targetZoom[playerIndex] != target) {
            this.targetZoom[playerIndex] = target;
            this.startZoom[playerIndex] = this.zoom[playerIndex];
        }
    }

    public ArrayList<Integer> getDefaultZoomLevels() {
        ArrayList<Integer> list = new ArrayList<Integer>();
        float[] levels = this.zoomLevelsDefault;
        for (int i = 0; i < levels.length; ++i) {
            list.add(Integer.valueOf(Math.round(levels[i] * 100.0F)));
        }
        return list;
    }

    public void setZoomLevelsFromOption(String option) {
        this.zoomLevels = this.zoomLevelsDefault;
        if (option == null || option.isEmpty()) {
            return;
        }
        String[] split = option.split(";");
        if (split.length == 0) {
            return;
        }
        ArrayList<Integer> list = new ArrayList<Integer>();
        for (String s : split) {
            if (!s.isEmpty()) {
                try {
                    int val = Integer.parseInt(s);
                    for (float f : this.zoomLevels) {
                        if (Math.round(f * 100.0F) == val) {
                            if (!list.contains(val)) {
                                list.add(val);
                            }
                            break;
                        }
                    }
                } catch (NumberFormatException ignored) {}
            }
        }
        if (!list.contains(100)) {
            list.add(100);
        }
        // Always include ultra close-up / first-person zoom levels (35%, 25%, 18%)!
        if (!list.contains(35)) list.add(35);
        if (!list.contains(25)) list.add(25);
        if (!list.contains(18)) list.add(18);

        list.sort((a, b) -> b - a);
        this.zoomLevels = new float[list.size()];
        for (int i = 0; i < list.size(); ++i) {
            int pIdx = IsoPlayer.getPlayerIndex();
            if (Core.getInstance().getOffscreenHeight(pIdx) > 1440) {
                this.zoomLevels[i] = (float)list.get(i) / 100.0F - 0.25F;
            } else {
                this.zoomLevels[i] = (float)list.get(i) / 100.0F;
            }
            if (this.zoomLevels[i] < 0.15F) {
                this.zoomLevels[i] = 0.15F;
            }
        }
    }

    public void destroy() {
        if (this.Current == null) {
            return;
        }
        this.Current.destroy();
        this.Current = null;
        this.FBOrendered = null;
        for (int i = 0; i < 4; ++i) {
            this.zoom[i] = this.targetZoom[i] = 1.0F;
        }
    }

    public void create(int xres, int yres) throws Exception {
        if (!this.bZoomEnabled) {
            return;
        }
        if (this.zoomLevels == null) {
            this.zoomLevels = this.zoomLevelsDefault;
        }
        this.zoomedInLevel = this.zoomLevels[this.zoomLevels.length - 1];
        this.zoomedOutLevel = this.zoomLevels[0];
        int w = ImageUtils.getNextPowerOfTwoHW(xres);
        int h = ImageUtils.getNextPowerOfTwoHW(yres);
        this.Current = this.createTexture(w, h, false);
    }

    public void update() {
        int pIdx = IsoPlayer.getPlayerIndex();
        if (!this.bZoomEnabled) {
            this.zoom[pIdx] = this.targetZoom[pIdx] = 1.0F;
        }
        if (this.bAutoZoom[pIdx] && IsoCamera.CamCharacter != null && this.bZoomEnabled) {
            float dist = IsoUtils.DistanceTo(IsoCamera.getRightClickOffX(), IsoCamera.getRightClickOffY(), 0.0F, 0.0F);
            float ratio = dist / 300.0F;
            if (ratio > 1.0F) ratio = 1.0F;
            float target = this.shouldAutoZoomIn() ? this.zoomedInLevel : this.zoomedOutLevel;
            target += ratio;
            if (target > this.zoomLevels[0]) {
                target = this.zoomLevels[0];
            }
            if (IsoCamera.CamCharacter.getVehicle() != null) {
                target = this.getMaxZoom();
            }
            this.setTargetZoom(pIdx, target);
        }
        float step = 0.004F * GameTime.instance.getMultiplier() / GameTime.instance.getTrueMultiplier() * (Core.TileScale == 2 ? 1.5F : 1.5F);
        if (!this.bAutoZoom[pIdx]) {
            step *= 5.0F;
        } else if (this.targetZoom[pIdx] > this.zoom[pIdx]) {
            step *= 1.0F;
        }
        if (this.targetZoom[pIdx] > this.zoom[pIdx]) {
            this.zoom[pIdx] += step;
            IsoPlayer.players[pIdx].dirtyRecalcGridStackTime = 2.0F;
            if (this.zoom[pIdx] > this.targetZoom[pIdx] || Math.abs(this.zoom[pIdx] - this.targetZoom[pIdx]) < 0.001F) {
                this.zoom[pIdx] = this.targetZoom[pIdx];
            }
        }
        if (this.targetZoom[pIdx] < this.zoom[pIdx]) {
            this.zoom[pIdx] -= step;
            IsoPlayer.players[pIdx].dirtyRecalcGridStackTime = 2.0F;
            if (this.zoom[pIdx] < this.targetZoom[pIdx] || Math.abs(this.zoom[pIdx] - this.targetZoom[pIdx]) < 0.001F) {
                this.zoom[pIdx] = this.targetZoom[pIdx];
            }
        }
        this.setCameraToCentre();
    }

    private boolean shouldAutoZoomIn() {
        if (IsoCamera.CamCharacter == null) return false;
        IsoGridSquare sq = IsoCamera.CamCharacter.getCurrentSquare();
        if (sq != null && !sq.isOutside()) return true;
        IsoPlayer player = Type.tryCastTo(IsoCamera.CamCharacter, IsoPlayer.class);
        if (player == null) return false;
        if (player.isRunning() || player.isSprinting()) return false;
        if (player.closestZombie < 6.0F && player.isTargetedByZombie()) return true;
        return player.lastTargeted < (float)(PerformanceSettings.getLockFPS() * 4);
    }

    private void setCameraToCentre() {
        PlayerCamera cam = IsoCamera.cameras[IsoPlayer.getPlayerIndex()];
        cam.center();
    }

    private TextureFBO createTexture(int w, int h, boolean test) {
        if (test) {
            Texture tex = new Texture(w, h, 16);
            TextureFBO fbo = new TextureFBO(tex);
            fbo.destroy();
            return null;
        }
        Texture tex = new Texture(w, h, 19);
        return new TextureFBO(tex);
    }

    public void render() {
        if (this.Current == null) return;
        int maxPlayer = 0;
        for (int i = 3; i >= 0; --i) {
            if (IsoPlayer.players[i] != null) {
                maxPlayer = i > 1 ? 3 : i;
                break;
            }
        }
        maxPlayer = Math.max(maxPlayer, IsoPlayer.numPlayers - 1);
        for (int i = 0; i <= maxPlayer; ++i) {
            if (Core.getInstance().RenderShader != null) {
                IndieGL.StartShader(Core.getInstance().RenderShader, i);
            }
            int sx = IsoCamera.getScreenLeft(i);
            int sy = IsoCamera.getScreenTop(i);
            int sw = IsoCamera.getScreenWidth(i);
            int sh = IsoCamera.getScreenHeight(i);
            if (IsoPlayer.players[i] != null || GameServer.bServer && ServerGUI.isCreated()) {
                ((Texture)this.Current.getTexture()).rendershader2((float)sx, (float)sy, (float)sw, (float)sh, sx, sy, sw, sh, 1.0F, 1.0F, 1.0F, 1.0F);
            } else {
                SpriteRenderer.instance.renderi(null, sx, sy, sw, sh, 0.0F, 0.0F, 0.0F, 1.0F, null);
            }
        }
        if (Core.getInstance().RenderShader != null) {
            IndieGL.EndShader();
        }
        IsoCursor.getInstance().render(0);
    }

    public TextureFBO getCurrent(int playerIndex) {
        return this.Current;
    }

    public Texture getTexture(int playerIndex) {
        return (Texture)this.Current.getTexture();
    }

    public void doZoomScroll(int playerIndex, int del) {
        this.targetZoom[playerIndex] = this.getNextZoom(playerIndex, del);
    }

    public float getNextZoom(int playerIndex, int del) {
        if (!this.bZoomEnabled || this.zoomLevels == null) {
            return 1.0F;
        }
        if (del > 0) {
            for (int i = this.zoomLevels.length - 1; i > 0; --i) {
                if (this.targetZoom[playerIndex] == this.zoomLevels[i]) {
                    return this.zoomLevels[i - 1];
                }
            }
        } else if (del < 0) {
            for (int i = 0; i < this.zoomLevels.length - 1; ++i) {
                if (this.targetZoom[playerIndex] == this.zoomLevels[i]) {
                    return this.zoomLevels[i + 1];
                }
            }
        }
        return this.targetZoom[playerIndex];
    }

    public float getMinZoom() {
        if (this.bZoomEnabled && this.zoomLevels != null && this.zoomLevels.length != 0) {
            return this.zoomLevels[this.zoomLevels.length - 1];
        }
        return 1.0F;
    }

    public float getMaxZoom() {
        if (this.bZoomEnabled && this.zoomLevels != null && this.zoomLevels.length != 0) {
            return this.zoomLevels[0];
        }
        return 1.0F;
    }

    public boolean test() {
        try {
            this.createTexture(16, 16, true);
            return true;
        } catch (Exception e) {
            DebugLog.General.error("Failed to create Test FBO");
            e.printStackTrace();
            Core.SafeMode = true;
            return false;
        }
    }
}
