/**
 * Stats4U - "Show a counter now" in the setup notice (Dashboard, plugin list).
 *
 * Only on click, the browser asks stats4u.net for a free counter number
 * (action=wpneu, the same request as "Request a new counter number" on the
 * settings page), sending only the language of the admin area. The number then
 * goes to admin-post.php (action=stats4u_schnellstart, with a nonce), which
 * saves it. Without JavaScript the button stays hidden and the notice offers
 * the step-by-step setup.
 */
(function () {
	var d = document, k = d.getElementById("stats4u_schnell"), N = window.stats4uSchnell;
	if (!k || !N || !window.fetch || !window.URLSearchParams) { return; }
	var st = d.getElementById("stats4u_schnell_status"),
		f = d.getElementById("stats4u_schnell_form"),
		info = d.getElementById("stats4u_schnell_info");
	if (!st || !f) { return; }
	k.hidden = false;
	if (info) { info.hidden = false; }
	k.addEventListener("click", function () {
		var q = new URLSearchParams();
		q.append("lang", N.lang);
		k.disabled = true;
		st.textContent = N.laedt;
		fetch(N.ziel, { method: "POST", body: q, credentials: "omit" })
			.then(function (r) { return r.json(); })
			.then(function (a) {
				if (!a || !a.ok || !/^\d{1,12}$/.test(a.id || "")) {
					k.disabled = false;
					st.textContent = (a && N[a.code]) || N.netz;
					return;
				}
				f.elements.stats4u_id.value = a.id;
				f.submit();
			})
			.catch(function () { k.disabled = false; st.textContent = N.netz; });
	});
})();
