import { RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		heading,
		subtitle,
		buttonText,
		buttonUrl,
		backgroundImage,
		textAlign,
		overlayColor,
	} = attributes;

	const heroStyle = {
		backgroundImage: backgroundImage
			? `url(${ backgroundImage })`
			: undefined,
		textAlign,
	};

	const overlayStyle = {
		backgroundColor: overlayColor,
	};

	return (
		<section className="hero-block" style={ heroStyle }>
			<div className="hero-block__overlay" style={ overlayStyle }>
				<div className="hero-block__content">

					<RichText.Content
						tagName="h1"
						className="hero-block__title"
						value={ heading }
					/>

					<RichText.Content
						tagName="p"
						className="hero-block__subtitle"
						value={ subtitle }
					/>

					{ buttonText && (
						<a
							className="hero-block__button"
							href={ buttonUrl || "#" }
						>
							{ buttonText }
						</a>
					) }

				</div>
			</div>
		</section>
	);
}