import { useState } from 'react';
import { useAuth } from '../Cont/authContext';
import { usePaletteData } from './hooks/use-pallete-data';
import { useColorManagement } from './hooks/color-management';

import PaletteCreator from './components/palette-creator';
import PalettesList from './components/palettes-list';

const ColorPaletteCreator = () => {
  const { currentUser } = useAuth();
  const [paletteName, setPaletteName] = useState('');
  const [editingPaletteId, setEditingPaletteId] = useState(null);
  const [displayedPalette, setDisplayedPalette] = useState(null);

  const { palettes, loading, loadFirebasePalettes, savePalette, deletePalette } =
    usePaletteData(currentUser);

  const {
    colors,
    setColors,
    generatedColors,
    setGeneratedColors,
    selectedColor,
    colorFormat,
    setColorFormat,
    hoveredColor,
    setHoveredColor,
    formatColorText,
    copyColorToClipboard,
    generateSimilarColors,
    addColor,
    addGeneratedColor,
    removeColor,
    changeColor,
  } = useColorManagement();

  const resetPalette = () => {
    setColors([]);
    setPaletteName('');
    setEditingPaletteId(null);
    setGeneratedColors([]);
  };

  const handleSavePalette = async () => {
    const success = await savePalette(paletteName, colors, editingPaletteId);
    if (success) resetPalette();
  };

  const handleLoadPalette = (palette) => {
    if (editingPaletteId === palette.id) {
      resetPalette();
    } else {
      setColors(palette.colors);
      setPaletteName(palette.name);
      setEditingPaletteId(palette.id);
      setDisplayedPalette(null);
    }
  };

  const handleDisplayPalette = (palette) => {
    setDisplayedPalette(displayedPalette && displayedPalette.id === palette.id ? null : palette);
  };

  const handleDeletePalette = async (id) => {
    const success = await deletePalette(id);
    if (success) {
      resetPalette();
      if (displayedPalette && displayedPalette.id === id) setDisplayedPalette(null);
    }
  };

  return (
    <div className="relative block min-h-screen w-full overflow-hidden bg-[#0f0a1f] md:flex">
      <PaletteCreator
        currentUser={currentUser}
        paletteName={paletteName}
        setPaletteName={setPaletteName}
        selectedColor={selectedColor}
        onColorChange={changeColor}
        colors={colors}
        generatedColors={generatedColors}
        loading={loading}
        onSavePalette={handleSavePalette}
        onAddColor={addColor}
        onGenerateSimilar={generateSimilarColors}
        onAddGeneratedColor={addGeneratedColor}
        onRemoveColor={removeColor}
        onClearGenerated={() => setGeneratedColors([])}
      />

      <PalettesList
        currentUser={currentUser}
        palettes={palettes}
        loading={loading}
        displayedPalette={displayedPalette}
        editingPaletteId={editingPaletteId}
        hoveredColor={hoveredColor}
        colorFormat={colorFormat}
        setColorFormat={setColorFormat}
        onReloadPalettes={loadFirebasePalettes}
        onLoadPalette={handleLoadPalette}
        onDisplayPalette={handleDisplayPalette}
        onDeletePalette={handleDeletePalette}
        onColorHover={setHoveredColor}
        onColorLeave={() => setHoveredColor(null)}
        onCopyColor={copyColorToClipboard}
        formatColorText={formatColorText}
      />
    </div>
  );
};

export default ColorPaletteCreator;