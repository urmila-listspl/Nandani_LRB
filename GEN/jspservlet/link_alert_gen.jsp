<link rel="stylesheet" href="../../csslib/common.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid_skins.css">

<script src="../../jslib/grid/dhtmlXCommon.js"></script>
<script src="../../jslib/grid/dhtmlXGrid.js"></script>
<script src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<script src="../../jslib/library.js"></script>
<script src="../js/link_alert_gen.js"></script>

<html>
<head>
<title>Linking Of Alerts And Users</title>
</head>
<body class="form_bgcolor" onLoad="doOnLoad()">
	<form method="post" action="../../jsplib/saveData.jsp" name="link_alert_gen" id="link_alert_gen">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<center>
			<table>
				<tr>
				 	<td><label id="lbl_mcode">Module Code</label></td>
					<td><input name="lnu_module" type="text" class="largecodechar_property" id="lnu_module" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled value="<%= request.getParameter("module") %>"></td>
					<td><input name="module_desc" type="text" class="nmordesc_property" id="module_desc" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				</tr>
				<tr>
				 	<td><label id="lbl_ocode">User Code</label></td>
					<td><input name="lnu_usrcd" type="text" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" id="lnu_usrcd"></td>
					<td><input name="user_desc" type="text" class="nmordesc_property" id="user_desc" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				</tr>
				<tr>
				  <td>
				    <input type="hidden" name="lnu_entryno" id="lnu_entryno" value="1">
					<input type="hidden" name="sqm_year" id="sqm_year" value="<%=session.getAttribute("p_current_year")%>"> 
					<input type="hidden" name="lnu_entryby" id="lnu_entryby">
					<input type="hidden" name="lnu_entrydate" id="lnu_entrydate"> 
				  </td>
				</tr>
			</table>
			<table border="1px" bordercolor="#B1C3BE" align="center">
				<tr>
					<td colspan="4" align="center">
						<div id="gridbox1" width="380px" height="200px" allign="center"  bordercolor="#CCCCCC"></div>
					</td>
				</tr>
		   </table>
		   <table border="1px" bordercolor="#B1C3BE" align="center">
				<tr>
					<td colspan="4" align="center">
						<div id="gridbox2" width="570px" height="200px" allign="center"  bordercolor="#CCCCCC"></div>
					</td>
				</tr>
		   </table>
		   <table id="hidden_tab" name="hidden_tab">
			</table>		
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	</form>	
</body>
</html>
