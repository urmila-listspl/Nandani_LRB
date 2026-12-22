<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<link rel="stylesheet" href="../../csslib/common.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">

<script type="text/javascript" src="../../jslib/library.js"></script>
<script src="../../jslib/grid/dhtmlXCommon.js"></script>
<script src="../../jslib/grid/dhtmlXGrid.js"></script>	
<script src="../../jslib/grid/dhtmlXGridCell.js"></script>	
<script src="../../jslib/library.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<script src="../js/uom_prm_gen_frm.js"></script>

<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Unit Of Measurement</title>
	</head>
	<body class="form_bgcolor" onLoad="toCallInitialSetting()">
		<form method="post" action="../../jsplib/saveData.jsp"  name="uom_prm_gen_frm" id="uom_prm_gen_frm">
			<jsp:include page="../../jsplib/header_frm.jsp"/>
			<center>
				<table class="for_tabledata_right">
					<tr>
						<td width="206"><label id="shortuom">UOM</label></td>
						<td width="197" class="for_tabledata_left"><input type="text" name="uom_shrtunit" id="uom_shrtunit" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)"></td>
					</tr>
					<tr>
						<td><label id="longuom">Long Form Of UOM</label></td>
						<td class="for_tabledata_left"><input type="text" name="uom_longunit" id="uom_longunit" class="largecodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)"></td>
					</tr>
					<tr>
						<td><label id="desc">Description</label></td>
						<td class="for_tabledata_left"><input type="text" name="uom_descr" id="uom_descr" class="largecodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)"></td>
					</tr>
					<tr>
						<td><label id="unitof">As Unit Of</label></td>
						<td class="for_tabledata_left">
						<input type="text" name="uom_unitof" id="uom_unitof" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)">
						<input type="text" name="uom_unitofdescr" id="uom_unitofdescr" class="smallnmordesc_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)" disabled>						</td>
					</tr>
					<tr>
					  <td height="33"><label id="isbaseunit">Is Base Unit?</label></td>
						<td class="for_tabledata_left">
							<select name="uom_isbase" size="1" id="uom_isbase" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)">
								<option value="Y">Yes</option>
								<option value="N">No</option>
							</select>
							<label id="itsbaseunit">Base Unit</label>
							<input name="uom_itsbase" type="text" id="uom_itsbase" onFocus="callCurrentObject(this)" onBlur="callValidate(this)" size="18" disabled>						</td>
					</tr>
					<tr>
						<td><label id="convfact">Conversion Factor With Base Unit</label></td>
						<td class="for_tabledata_left"><input type="text" name="uom_convfact" id="uom_convfact" class="codenumber_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)">
						<label id="corrlenunit">Corresponding Length Unit </label>
						<input type="text" name="uom_corrlenunit" id="uom_corrlenunit" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)" disabled="disabled"></td>
					</tr>
					<tr>
						<td><label id="sysuom">Is It System Defined UOM?</label></td>
						<td class="for_tabledata_left">
							<input name="uom_systemuom" type="text" id="uom_systemuom" onFocus="callCurrentObject(this)" onBlur="callValidate(this)" class="smallcodechar_property" value="No" disabled>						</td>
					</tr>
					<tr>
						<td><label id="uom_isrealallow_lbl">Allow Non-Integer Value ?</label></td>
						<td class="for_tabledata_left">
							<select name="uom_isrealallow" size="1" id="uom_isrealallow" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)">
								<option value="Y">Yes</option>
								<option value="N" selected>No</option>
							</select>						</td>
					</tr>
					<tr>
						<td>
							<input name="uom_entryby" type="hidden" id="uom_entryby">
							<input name="uom_entrydate" type="hidden" id="uom_entrydate">
							<input name="uom_authby" type="hidden" id="uom_authby">
							<input name="uom_authdate" type="hidden" id="uom_authdate">
							<input name="uom_entrystatus" type="hidden" id="uom_entrystatus">
							<input name="uom_sequencealert" type="hidden" id="uom_sequencealert">						</td>
					</tr>
				</table>
			</center>
			<jsp:include page="../../jsplib/footer_frm.jsp"/>
			<table id="hidden_tab">
			</table>
		</form>	
	</body>
</html>
