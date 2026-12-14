import { SketchPicker } from 'react-color';
import { useMediaQuery } from '@react-hook/media-query';

const ColorPicker = ({ selectedColor, onColorChange }) => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');

  // desktop: 80% | tabletă: 70% | telefon: 60%
  const pickerWidth = isDesktop ? '80%' : isTablet ? '70%' : '60%';

  return (
    <div className="mx-auto flex w-[90%] justify-center">
      <SketchPicker
        color={selectedColor}
        onChangeComplete={onColorChange}
        width={pickerWidth}
        styles={{
          default: {
            picker: { borderRadius: 0, boxShadow: 'none' },
          },
        }}
      />
    </div>
  );
};

export default ColorPicker;