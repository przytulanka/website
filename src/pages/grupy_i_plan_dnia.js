import React from 'react';

import SEO from 'components/SEO';
import Groups from 'views/Groups';

const GroupsPage = () => (
	<>
		<SEO
			title="Grupy i plan dnia"
			description="Grupy przedszkolne Kaczuszki, Misie i Zajączki oraz ramowy plan dnia w Przedszkolu Przytulanka w Sulejówku."
			pathname="/grupy_i_plan_dnia/"
		/>
		<Groups id="groups" />
	</>
);

export default GroupsPage;
