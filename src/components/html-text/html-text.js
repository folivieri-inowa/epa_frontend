import PropTypes from 'prop-types';

import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export default function HtmlText({ 
  text,
  children, 
  component = Typography,
  ...other 
}) {
  // Usa text se fornito, altrimenti children
  const content = text || children;
  
  // Controlla se il contenuto contiene tag HTML complessi come <ul>, <li>, etc.
  const hasComplexHtml = content && /<(ul|ol|li|strong|em|b|i)\b[^>]*>/i.test(content);
  
  const Component = component;

  if (hasComplexHtml) {
    // Usa dangerouslySetInnerHTML per HTML complesso
    return (
      <Component
        {...other}
        sx={{
          ...other.sx,
        }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  // Per HTML semplice (solo <br />), converti in line breaks
  const processedText = content
    ?.replace(/<br\s*\/?><br\s*\/?>/gi, '\n\n')
    ?.replace(/<br\s*\/?>/gi, '\n');

  return (
    <Component
      {...other}
      sx={{
        whiteSpace: 'pre-line', // Questo fa sì che i \n vengano interpretati come line breaks
        ...other.sx,
      }}
    >
      {processedText}
    </Component>
  );
}

HtmlText.propTypes = {
  text: PropTypes.string,
  children: PropTypes.string,
  component: PropTypes.elementType,
};
