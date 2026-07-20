import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	BlockControls,
	AlignmentToolbar,
	BlockAlignmentToolbar,
} from '@wordpress/block-editor';

import {
	PanelBody,
	Button,
	TextControl,
	ColorPalette,
	RangeControl,
} from '@wordpress/components';

import './editor.scss';

export default function Edit({ attributes, setAttributes }) {

	const {
		heading,
		subtitle,
		buttonText,
		buttonUrl,
		backgroundImage,
		textAlign,
		overlayColor,
	} = attributes;

	const blockProps = useBlockProps({
		className: 'hero-block',
		style: {
			backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
			backgroundSize: 'cover',
			backgroundPosition: 'center',
			backgroundRepeat: 'no-repeat',
			textAlign,
			minHeight: '600px',
			width: '100%',
		},
	});

	return (
		<>
			<BlockControls group="block">
				<BlockAlignmentToolbar />
			</BlockControls>

			<BlockControls group="inline">
				<AlignmentToolbar
					value={textAlign}
					onChange={(value) => setAttributes({ textAlign: value })}
				/>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={__('Hero Settings', 'hero-block')}>

					<TextControl
						label={__('Button URL', 'hero-block')}
						value={buttonUrl}
						onChange={(value) => setAttributes({ buttonUrl: value })}
					/>

				</PanelBody>

				<PanelBody title={__('Overlay Color', 'hero-block')} initialOpen={false}>

					<ColorPalette
						value={overlayColor}
						onChange={(color) => setAttributes({ overlayColor: color })}
					/>

				</PanelBody>

				<PanelBody title={__('Background Image', 'hero-block')} initialOpen={false}>

					<MediaUploadCheck>

						<MediaUpload
							allowedTypes={[ 'image' ]}
							onSelect={(media) => setAttributes({ backgroundImage: media.url })}
							render={({ open }) => (
								<Button variant="primary" onClick={open}>
									{backgroundImage ? __('Replace Image') : __('Upload Image')}
								</Button>
							)}
						/>

					</MediaUploadCheck>

				</PanelBody>

			</InspectorControls>

			<section {...blockProps}>

				<div
					className="hero-block__overlay"
					style={{ backgroundColor: overlayColor }}
				>

					<div className="hero-block__content">

						<RichText
							tagName="h1"
							className="hero-block__title"
							value={heading}
							placeholder="Hero Heading..."
							onChange={(value) => setAttributes({ heading: value })}
						/>

						<RichText
							tagName="p"
							className="hero-block__subtitle"
							value={subtitle}
							placeholder="Subtitle..."
							onChange={(value) => setAttributes({ subtitle: value })}
						/>

						<RichText
							tagName="a"
							className="hero-block__button"
							value={buttonText}
							placeholder="Button Text"
							onChange={(value) => setAttributes({ buttonText: value })}
						/>

					</div>

				</div>

			</section>

		</>
	);
}