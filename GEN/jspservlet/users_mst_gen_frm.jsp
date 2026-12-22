<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%	
	try
	{
		String path=(String)session.getAttribute("p_path");
		String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","users_mst_gen_frm.xml");
	}catch(Exception e){}
%>
<html>
<head>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<script src="../js/users_mst_gen_frm.js"></script>
<link rel="stylesheet" href="../../csslib/common.css">
		<title>User Master</title>
</head>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form method="post" action="../../jsplib/commonSaveData.jsp" name="users_mst_gen_frm" id="users_mst_gen_frm">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<table  class="for_tabledata_right" >
				<tr>
					<td > <label id="lbl_usm_initials">Initial</label></td>
					<td colspan="2" class="for_tabledata_left"><input name="usm_initials" type="text" id="usm_initials" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>
			<tr>
					<td><label id="lbl_usm_name">User Name</label></td>
					<td colspan="2" class="for_tabledata_left"><input name="usm_name"  type="text" id="usm_name"  class="nmordesc_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)" disabled="disabled"></td>
				</tr>
				<tr>
					<td><label id="lbl_usm_code">Login ID</label></td>
					<td colspan="2" class="for_tabledata_left"><input name="usm_code" type="text" class="largecodechar_property" id="usm_code" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)" disabled="disabled"></td>
				</tr>
				<!--<tr>
					<td><label id="lbl_dummy_password">Password</label></td>
					<td colspan="2" class="for_tabledata_left"><input name="dummy_password" type="password" id="dummy_password" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)">
				    <input name="usm_password" type="hidden" id="usm_password" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>
				<tr>
					<td><label id="lbl_reenterpass">Re-Enter Password</label></td>
					<td colspan="2" class="for_tabledata_left"><input name="reenterpass"  type="password" id="reenterpass" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>-->
				<tr>
				  <td><label id="lbl_usrtype">User Type</label></td>
				  <td colspan="2" class="for_tabledata_left"><select name="usm_usrtype" id="usm_usrtype" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >
                    <option value="A">Administrator</option>
					<option value="C">Clerk</option>
					<option value="O">Bank Officer</option>
					<option value="S">Software Company</option>
                  </select></td>
			  </tr>
			  <tr>
				  <td><label id="lbl_usrtype">Branch/Ho</label></td>
				  <td colspan="2" class="for_tabledata_left"><select name="usm_brnho" id="usm_brnho" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >
                    <option value="B">Branch</option>
					<option value="H">Head Office</option>
                  </select>
				  </td>
			  </tr>
			  <tr id="brncd">
			  <td><label id="lbl_usm_brncd">Branch Code</label></td>
				  <td class="for_tabledata_left"><input name="usm_brncd" type="text" id="usm_brncd" class="smallcodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				  </tr>
				<tr>
				  <td><label id="lbl_usm_cellno">Mobile No</label></td>
				  <td class="for_tabledata_left"><input name="usm_cellno" type="text" id="usm_cellno" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
			  </tr>
			<!--	<tr>
				  <td><label id="lbl_usm_emailid">Email Id</label></td>
				  <td class="for_tabledata_left" colspan="2">
				    <input name="usm_emailid"  type="text" id="usm_emailid" class="nmordesc_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)">				 </td>
			  </tr>
			  <tr>
				  <td><label id="lbl_usm_status">Status</label></td>
				  <td class="for_tabledata_left"><input name="usm_status"  type="text" id="usm_status" class="largecodechar_property" disabled="disabled" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
			      
			  </tr>
			  <tr>
			  		<td><label id="lbl_usm_statusdt">Status Date</label></td>
				  <td class="for_tabledata_left"><input name="usm_statusdt" type="text" id="usm_statusdt" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
			  </tr>-->
				<tr>
				  <td><input type="hidden" id="usm_entryby" name="usm_entryby"></td>
				  <td colspan="2"><input type="hidden" id="usm_entrystatus" name="usm_entrystatus">
				  <!--<input type="hidden" id="usm_authdate" name="usm_authdate">
				  <input type="hidden" id="usm_authby" name="usm_authby">-->
				  <input type="hidden" id="usm_entrydate" name="usm_entrydate"></td>	
				</tr>
				<!--<tr>
				<td></td>
					<td class="for_tabledata_right"><input name="mark_ret_btn" id="mark_ret_btn" type="button" value="Mark Retired" disabled="disabled"   class="for_largebutton"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)" onClick="retir_btnclk()"/>			
						<input name="mark_work_btn" id="mark_work_btn" type="button" value="Mark Working"   class="for_largebutton" disabled="disabled"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)" onClick="work_btnclk()"/>
			  		</td>
				</tr>-->
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>