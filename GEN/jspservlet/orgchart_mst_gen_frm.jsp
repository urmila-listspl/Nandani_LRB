<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<script  src="../../jslib/grid/dhtmlXCommon.js"></script>
<script  src="../../jslib/grid/dhtmlXGrid.js"></script>	
<script  src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_srnd.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_start.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_drag.js"></script>
<script src="../../jslib/grid/dhtmlXTree.js"></script>	
<script src="../../jslib/grid/dhtmlXTreeGrid.js"></script>
<script  src="../js/orgchart_mst_gen_frm.js"></script>
<script  src="../../jslib/library.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<link rel="stylesheet" href="../../csslib/common.css">
<link rel="STYLESHEET" type="text/css" href="../../csslib/dhtmlXGrid.css">
<link rel="stylesheet" type="text/css" href="../../csslib/dhtmlXTree.css">

<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
	<title>Organization Chart</title>
</head>
<body class="form_bgcolor" onLoad="orgchart_mst_gen_frm()">
	<form name="orgchart_mst_gen_frm" id="orgchart_mst_gen_frm" method="post" action="../../jsplib/saveData.jsp" >
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"/>
		<table id="orgchart_mst_gen" class="for_tabledata_right" border="0px" cellpadding="1" cellspacing="0" align="center">
			<tr>
			    <td>
		  			<label id="lbl_type">Type</label>
	     		</td>
           		<td class="for_tabledata_left">
					<select id="ocsm_type" name="ocsm_type" onBlur="callValidate(this)"  onFocus="callcurobj(this)" >
						<option value="L">Client</option>
						<option value="C">Company</option>
						<option value="P">Plant</option>
						<option value="S">Store</option>
						<option value="M">Store Compartment</option>
						<option value="T">Third Party</option>
						<!--option value="D">Default For All</option-->
						<option value="A">Accounting Sub Organization</option>
					</select>
				</td>
			</tr>
			<tr>
				<td>
		   			<label id="lbl_chartid">Chart Id</label>
         		</td>
       		  <td class="for_tabledata_left">
				<input type="text" name="ocsm_chartid" id="ocsm_chartid" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callcurobj(this)"></td>
			</tr>
			<tr>
				<td>
					<label id="lbl_shortname">Short Name</label>
             	</td>
           `	<td class="for_tabledata_left">
		   			<input type="text" name="ocsm_shortname" id="ocsm_shortname" class="smallnmordesc_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
         	<tr>
		 		<td>
           			<label id="lbl_title">Title</label>
				</td>
           		<td class="for_tabledata_left" colspan="4">
					<input type="text" name="ocsm_title" id="ocsm_title" class="nmordesc_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
         	<tr>
				<td>
					<label id="lbl_details">Details</label>
				</td>
				<td class="for_tabledata_left" colspan="4">
					<input type="text" name="ocsm_details" id="ocsm_details" class="nmordesc_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
         	<tr>
				<td><label id="lbl_parentid">Parent Id</label>
				</td>
				<td class="for_tabledata_left" colspan="4">
            		<input type="text" name="ocsm_parentid" id="ocsm_parentid" class="largecodechar_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
					<input type="text" name="ocsm_parenttitle" id="ocsm_parenttitle" class="smallnmordesc_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)" disabled>
				</td>
			</tr>
			<tr>
				<td>
					<label id="lbl_bin">Is It A Bin?</label>
				</td>
				<td class="for_tabledata_left">
					<select name="ocsm_isitabin" id="ocsm_isitabin" class="smallcodechar_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
						<option value="Y">Yes</option>
						<option value="N" selected>No</option>
					</select>
				</td>
			</tr>
			<tr>
				<td>
					<label id="lbl_r_or_v">Real Or Virtual</label> 
          		</td>
           		<td class="for_tabledata_left">
					<select name="ocsm_realorvirtual" id="ocsm_realorvirtual" class="smallcodechar_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
						<option value="R">Real</option>
						<option value="V">Virtual</option>
					</select>
				</td>
			</tr>
        	<tr>
         		<td><label id="lbl_dem_plane">Demand Plan Allowed?</label> 
             	</td>
           		<td class="for_tabledata_left" valign="middle">
					<select name="ocsm_demplanallowed" id="ocsm_demplanallowed" class="smallcodechar_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
						<option value="Y">Yes</option>
						<option value="N">No</option>
					</select>
				</td>
			</tr>
			<tr>
			    <td>
					<label id="lbl_adress">Address</label>
				</td>
           		<td class="for_tabledata_left" colspan="3">
					<textarea name="ocsm_address" cols="42" id="ocsm_address"  onBlur="callValidate(this)" onFocus="callcurobj(this)"></textarea>
				</td>
			</tr>
			<tr>
           		<td>
					<label id="lbl_city">City</label>
				</td>
           		<td class="for_tabledata_left" colspan="3">
					<input type="text" name="ocsm_city" id="ocsm_city" class="smallcodechar_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)">
					<input type="text" name="ocsm_citydesc" id="ocsm_citydesc" class="smallnmordesc_property"  onBlur="callValidate(this)" onFocus="callcurobj(this)" disabled>
				</td>
			</tr>
         	<tr>
           		<td>
					<label id="lbl_phones">Phone</label>
				</td>
           		<td class="for_tabledata_left">
					<input type="text" name="ocsm_phones" id="ocsm_phones" class="smallnmordesc_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
			<tr>
           		<td>
					<label id="lbl_fax">Fax</label>
				</td>
           		<td class="for_tabledata_left">
					<input type="text" name="ocsm_fax" id="ocsm_fax" class="smallnmordesc_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
			<tr>
           		<td>
					<label id="lbl_email">Email</label>
				</td>
           		<td class="for_tabledata_left">
					<input type="text" name="ocsm_email" id="ocsm_email" class="smallnmordesc_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
			<tr>
	           	<td>
			   		<label id="lbl_website">Website</label>
				</td>
           		<td class="for_tabledata_left">
					<input type="text" name="ocsm_website" id="ocsm_website" class="smallnmordesc_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
				</td>
			</tr>
			<tr>
	           	<td>
			   		<label id="lbl_accappl">Accounting Applicable</label>
				</td>
           		<td class="for_tabledata_left">
					<select id="ocsm_accappl" name="ocsm_accappl"  onBlur="callValidate(this)">
					<option value="Y">Yes</option>
					<option value="N">No</option></select>
				</td>
			</tr>
			<TR>
			<td align="center" colspan="2"><input type="button" id="Accountininfo" name="Accountininfo" value="Accounting Info" class="for_largebutton" onClick="Acorgchartfun()"></td>
			</TR>
			<tr>
			  <td>
					<input type="hidden" id="ocsm_entryby" name="ocsm_entryby">
					<input type="hidden" id="ocsm_entrydate" name="ocsm_entrydate">
					<input type="hidden" id="ocsm_authby" name="ocsm_authby">
					<input type="hidden" id="ocsm_authdate" name="ocsm_authdate">
					<input type="hidden" id="ocsm_entrystatus" name="ocsm_entrystatus">
					<span class="for_tabledata_left">
					<input type="hidden" name="cnt_comp" id="cnt_comp" class="largecodechar_property">
                    <input type="hidden" name="s_or_m" id="s_or_m" class="largecodechar_property">
                    <input type="hidden" name="plnt_apl" id="plnt_apl" class="largecodechar_property">
					<input type="hidden" name="afi_con" id="afi_con" class="largecodechar_property">
                    <input type="hidden" name="cnt_prnt" id="cnt_prnt" class="largecodechar_property">
				</span>				</td>
			</tr>
	    </table>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"/>
		<table id="hidden_tab" style="display:none">
		</table>
	</form>
</body>
</html>
