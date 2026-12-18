// Plausible snippet: queues calls until the script from p.jonasparnow.com has loaded
window.plausible =
	window.plausible ||
	function () {
		(plausible.q = plausible.q || []).push(arguments);
	};
plausible.init =
	plausible.init ||
	function (i) {
		plausible.o = i || {};
	};
plausible.init();
