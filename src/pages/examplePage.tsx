import { Footer, Header, Loading } from "../components";

export default function MainPage() {
	return (
		<div id="pageContainer">
			<Header name="Optional 'Important' Area">
				<div>1 Left Content, should include back buttons then application titles</div>
				<div>3 Central Content, should only really include search bar</div>
				<div>2 Right Content, should include page buttons then application titles</div>
			</Header>

			<Loading />

			<Footer />
		</div>
	);
}
