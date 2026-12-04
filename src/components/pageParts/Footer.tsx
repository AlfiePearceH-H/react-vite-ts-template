import "./Footer.css";

export default function Footer() {
	return (
		<footer className="pagefooter">
			<div className="footer--container">
				<h1>Holmes & Hills Solicitors</h1>
				<div className="footer--addresses">
					<div className="addressLocation">
						<h2 className="internalName">Witham</h2>
						<p className="addressLine1">8 The Grove Centre</p>
						<p className="addressLine2"></p>
						<p className="addressTown">Witham</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CM8 2YT</p>
						<h3 className="addressPhoneNumber">01376 557333</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Halstead</h2>
						<p className="addressLine1">Trinity Street</p>
						<p className="addressLine2"></p>
						<p className="addressTown">Halstead</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CO9 1JE</p>
						<h3 className="addressPhoneNumber">01787 475312</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Sudbury</h2>
						<p className="addressLine1">96 North Street</p>
						<p className="addressLine2"></p>
						<p className="addressTown">Sudbury</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Suffolk</p>
						<p className="addressPostCode">CO10 1RF</p>
						<h3 className="addressPhoneNumber">01787 276275</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Braintree</h2>
						<p className="addressLine1">Dale Chambers</p>
						<p className="addressLine2">Bocking End</p>
						<p className="addressTown">Braintree</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CM7 9AJ</p>
						<h3 className="addressPhoneNumber">01376 320456</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Marks Tey</h2>
						<p className="addressLine1">A12 Commercial Hub</p>
						<p className="addressLine2">London Road</p>
						<p className="addressTown">Marks Tey</p>
						<p className="addressCity">Colchester</p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CO6 1ED</p>
						<h3 className="addressPhoneNumber">01206 593933</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Tiptree</h2>
						<p className="addressLine1">Unit 2, Ketleys Place</p>
						<p className="addressLine2">84a Church Road</p>
						<p className="addressTown">Tiptree</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CO5 0HB</p>
						<h3 className="addressPhoneNumber">01621 817522</h3>
					</div>
					<div className="addressLocation">
						<h2 className="internalName">Coggeshall</h2>
						<p className="addressLine1">1 Market End</p>
						<p className="addressLine2"></p>
						<p className="addressTown">Coggeshall</p>
						<p className="addressCity"></p>
						<p className="addressCounty">Essex</p>
						<p className="addressPostCode">CO6 1TP</p>
						<h3 className="addressPhoneNumber">01376 557311</h3>
					</div>
				</div>
				<img src="public/Holmes-Hills-Stamp-WhiteLogo.png" alt="logo" width={70} height={70} />
			</div>
		</footer>
	);
}
