<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>

<link rel="stylesheet" href="../../csslib/common.css">
<link rel="STYLESHEET" type="text/css" href="../../csslib/dhtmlXGrid.css">

<script  src="../../jslib/grid/dhtmlXCommon.js"></script>
<script  src="../../jslib/grid/dhtmlXGrid.js"></script>	
<script  src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../js/userorg_hdr_gen_frm.js"></script>
<script src="../../jslib/library.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<script src="../../jslib/keyListener.js"></script>


<html>
	<style type="text/css">
<!--
.style1 {font-size: 12px}
-->
    </style>
<head><title>JSP Page</title></head>
		<body class="form_bgcolor" onload='doOnLoad()'>
			<FORM method="post" action="" name="userorg_hdr_gen_frm" id="userorg_hdr_gen_frm">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false"/>
				<TABLE align=center id="userorg_hdr_gen" class="for_tabledata_right" >
              		<tr> 
			        <td width="71"><label id="uotype">Type</label></td>
			        <td width="154" class="for_tabledata_left"><select name='uoh_type' id='uoh_type' class="largecodechar_property">
					<option value="PURCH">Purchase</option>
					<option value="PPC">Production Planning</option>
					</select></td>
			        </tr>
        
					<tr>    
			        <td><label id="uocode">Code</label></td>
			        <td class="for_tabledata_left"><input type="text" name='uoh_orgcode' id='uoh_orgcode' class="largecodechar_property" onBlur="callValidate(this)" onFocus="getcurobj(this)"></td>
        			</tr>
		
					<tr> 
		    	    <td><label id="uotitle">Title</label></td>
    		    	<td class="for_tabledata_left" colspan="2"><input type=text name='uoh_title' id='uoh_title' class="nmordesc_property" onBlur="callValidate(this)" onFocus="getcurobj(this)"></td>
		    	    </tr>
			
					<tr> 
			        <td><label id="isofclient">Is Of client </label></td>
    	    		<td class="for_tabledata_left"><select name="uoh_isofclient" id="uoh_isofclient" class="smallcodechar_property">
					<option value="Y"> YES </option>
					<option value="N"> NO </option></select>
					</tr>
				</table>
	
				<table align=center id="userorg_tl1_gen" class="for_tabledata_right">
		 			<tr> 
        			<td> <label id="uocomp">Company</label> </td>
       				<td class="for_tabledata_left"> <input type="text" name='uotc_company' id='uotc_company' class="smallcodechar_property" onBlur="callValidate(this)" onFocus="getcurobj(this)"></td>
					</tr>
					<tr><td></td>
					<td class="for_tabledata_left"> <input type="text" name='com_name' id='com_name' class="nmordesc_property"></td>
        			</tr>
		
					<tr> 
        			<td><label id="uoallplant">All Plant </label></td>
        			<td class="for_tabledata_left"><select name="uotc_allplants" id="uotc_allplants" class="smallcodechar_property" onChange="allPlant(this)">
        			<option value="Y"> YES </option>
					<option value="N"> NO </option></select>
   				  </tr>
				</table>
       
   				<table align=center id="userorg_tl2_gen" class="for_tabledata_right">
					<tr>
					<td colspan="1"><div id="userorg_tl2" height="300" width="400"></div></td>
					</tr>
				</table>
			<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"/>
        	</FORM>
		</body>
</html>

