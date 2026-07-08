// Auto-generation note: 54 curated Unsplash interior-design images for the Gallery page.
const keywords = [
  'modern-living-room','luxury-kitchen','minimalist-bedroom','home-office','dining-room',
  'walk-in-closet','bathroom-interior','false-ceiling-lighting','villa-interior','apartment-interior',
]

const baseIds = [
  '1600585154340-be6161a56a0c','1600210492486-724fe5c67fb0','1616486338812-3dadae4b4ace',
  '1618221195710-dd6b41faaea6','1497366216548-37526070297c','1631679706909-1844bbd07221',
  '1586023492125-27b2c045efd7','1556911220-e15b29be8c8f','1441986300917-64674bd600d8',
  '1414235077428-338989a2e8c0','1613977257363-707ba9348227','1600607687939-ce8a6c25118c',
  '1556909212-d5b604d0c90d','1595526114035-0d45ed16cfbf','1522071820081-009f0129c71c',
  '1445116572660-236099ec97a0','1600566753086-00f18fb6b3ea','1524634126442-357e0eac3c14',
  '1555041469-a586c61ea9bc','1497366811353-6870744d04b2',
]

const gallery = Array.from({ length: 54 }, (_, i) => {
  const id = baseIds[i % baseIds.length]
  return {
    id: i + 1,
    title: `${keywords[i % keywords.length].replace(/-/g, ' ')}`,
    image: `https://images.unsplash.com/photo-${id}?w=700&q=80&sig=${i + 1}`,
  }
})

export default gallery
