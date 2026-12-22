<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","query_define_frm.xml");
}catch(Exception e){System.out.println(e.toString());} 
%>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
		<script src="../js/query_define_frm.js"></script>
		<link rel="stylesheet" href="../../csslib/common.css">
		<title>Query Definer</title>
	</head>
	<center>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form  method="post" action="../../jsplib/commonSaveData.jsp"  id="query_define_frm" name="query_define_frm">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<center>
	<br />
	<!--<table>
		<tr>
			<td>
				<table cellpadding="5" cellspacing="0" border="0">
					<tr> 
						<td class="for_tabledata_right"><label id="lbl_qrdf_module">Module</label></td>
						<td class="for_tabledata_left"><select name="qrdf_module" id="qrdf_module" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="frm_dropdwn"></select>
						<label id="lbl_qrdf_prgid">Query ID</label>
						<input type="text" name="qrdf_prgid" id="qrdf_prgid" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property" maxlength=200> 
						<input type="text" name="qrdf_desc" id="qrdf_desc"  class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<label id="lbl_prgid_copy">Query Code For Copy</label>
						<input type="text" name="prgid_copy" id="prgid_copy" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property" maxlength=200 disabled="disabled">
						<input type="button" id="copy_query" class="for_smallbutton" value="Copy Query" onClick="copy_query_fun()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
						</td>
					</tr>
					<tr>
						<td class="for_tabledata_right"><label id="lbl_qrdf_mainmenu">In Main Menu</label></td>
						<td class="for_tabledata_left">
						<input name="qrdf_mainmenu" id="qrdf_mainmenu" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<label id="lbl_qrdf_submenu_1">In First Level Sub Menu</label>
						<input name="qrdf_submenu_1" id="qrdf_submenu_1" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<label id="lbl_qrdf_submenu_2">In Second Level Sub Menu</label>
						<input name="qrdf_submenu_2" id="qrdf_submenu_2" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
						</td>
				</tr>
				<tr style="display:none">
					<td class="for_tabledata_right">
						<label id="lbl_qrdf_expdata">Allow Export Data To Excel Sheet</label>					</td>
					<td colspan="2">
						<select name="qrdf_expdata" id="qrdf_expdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<option value="Y" selected>Yes</option>
						<option value="N">No</option>
						</select>		
						<label id="lbl_qrdf_prmappl">Parameter Appl</label>
						<select name="qrdf_prmappl" id="qrdf_prmappl" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<option value="Y" selected>Yes</option>
						<option value="N">No</option>
						</select>
						</td>
						</tr>
						<tr>
						<td colspan="3">					
						<label id="lbl_qrdf_staticdynamic">Static Or Dynamic Column Labels</label>
						<select name="qrdf_staticdynamic" id="qrdf_staticdynamic" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						<option value="S" selected>Static</option>
						<option value="D">Dynamic</option>
						</select>					
						<label id="lbl_qrdf_dynamictable">Table For Dynamic Column Label</label>
						<input name="qrdf_dynamictable" id="qrdf_dynamictable" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
					</td>
				</tr>
				<tr>
					<td  class="for_tabledata_right"><label id="lbl_qrdf_dbprocwithprm">Database Procedure With Parameter</label></td>
					<td class="for_tabledata_left"><textarea name="qrdf_dbprocwithprm"  cols="90"  rows="2" wrap="on" id="qrdf_dbprocwithprm" class="textarea" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
				</tr>
				<tr>
					<td  class="for_tabledata_right"><label id="lbl_qrdf_qrytoexecute">Query To Execute</label></td>
					<td class="for_tabledata_left"><textarea name="qrdf_qrytoexecute" cols="110" rows="4" wrap="ON" id="qrdf_qrytoexecute"  class="textarea" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
				</tr>	
				<tr>
					<td  class="for_tabledata_right"><label id="lbl_qrdf_where">Query 1  To Execute</label></td>
					<td class="for_tabledata_left"><textarea name="qrdf_where"  cols="110"  rows="2" wrap="ON" id="qrdf_where"  class="textarea"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
				</tr>	
				<tr>
					<td  class="for_tabledata_right">
						<label id="lbl_qrdf_orderby">Query 2  To Execute</label>					</td>
					<td class="for_tabledata_left">
						<textarea name="qrdf_orderby"  cols="110"  rows="2"  wrap="ON" id="qrdf_orderby"  class="textarea"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>					</td>
				</tr>	
			</table>
		</td>
	</tr>
	<tr>
		<td>
			<table>
				<tr>
					<td>
						<table>
							<tr>
								<td class="for_tabledata_left"><label id="lbl_cols" class="tables_heading"><b>Parameters</b></label></td>
								<td class="for_tabledata_right"><input type="button" id="queryrept_prmtl1_gen_Add" name="queryrept_prmtl1_gen_Add" value="Add Row" onClick="addRow('queryrept_prmtl1_gen')" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></td>
							</tr>
							<tr>
								<td height="25" colspan="10" class="for_tabledata_left">											
									<div id="queryrept_prmtl1_gen" name="queryrept_prmtl1_gen" height="200px" width="900px"></div>
								</td>
							</tr>
							<tr>
								<td colspan="10" class="for_tabledata_left">											
									<div id="queryrept_prmtl1_gen_PagingArea" name="queryrept_prmtl1_gen_PagingArea"></div>
								</td>
							</tr>
						</table>
					</td>
			  	</tr>
			</table>
		</td>
	</tr>
	<tr>
		<td>
			<table style="display:none">
				<tr>
					<td>
					</td>
					<td align="center">
						<label id="lbl_qrgc_colwidth1">Width</label>
					</td>
					<td align="center">
						<label id="lbl_qrgc_colalign1">Align</label>
					</td>
					<td align="center">
						<label id="lbl_qrgc_coltype1">Type</label>
					</td>
					<td align="center">
						<label id="lbl_qrgc_colsplitat1">Split At</label>
					</td>
					<td align="right">
						<label id="lbl_qrgc_colpstoothqry1">Pass To Another Query</label>
					</td>
					<td align="center">
						<label id="lbl_qrgc_aggregatefun1">Aggregate Function</label>
					</td>
				</tr>
				<tr class="for_tabledata_right">
				<td class="for_tabledata_right"><label id="lbl_default">Default</label></td>
				<td class="for_tabledata_left">
					<input type="text" name="qrgc_colwidth1" id="qrgc_colwidth1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">				
				</td>
				<td>
					<select name="qrgc_colalignl" id="qrgc_colalignl" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">
					<option value="L">Left</option>
					<option value="C">Center</option>
					<option value="R">Right</option>
					</select>
				</td>
				<td>
					<select name="qrgc_coltype1" id="qrgc_coltype1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">
					<option value="varchar2">Varchar2</option>
					<option value="number">Number</option>
					<option value="date">Date</option>
					<option value="real">Real</option>
					</select>
				</td>
				<td>
					<select type="text" name="qrgc_colsplitat1" id="qrgc_colsplitat1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property"> 
					<option value="Y">Yes</option>
					<option value="N">No</option>
					</select>
				</td>
				<td>
					<select name="qrgc_colpstoothqry1" id="qrgc_colpstoothqry1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="largecodechar_property">
					<option value="Y">Yes</option>
					<option value="N">No</option>
					</select>
				</td>
				<td>
					<select name="qrgc_aggregatefun1" id="qrgc_aggregatefun1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="largecodechar_property">
					<option value="S">Sum</option>
					<option value="A">Avg</option>
					<option value="C">Count</option>
					<option value="M">Min</option>
					<option value="X">Max</option>
					<option value="N">None</option>
					</select>
				</td>
			  </tr>
			</table>
		</td>
	</tr>
	<tr>
		<td>
			<table>
				<tr>
					<td>
						<table>
							<tr>
							<td  class="for_tabledata_left"><label id="lbl_cols" class="tables_heading"><b>Columns</b></label></td>
							<td class="for_tabledata_right"><input type="button" id="queryrept_grdcltl2_gen_Add" name="queryrept_grdcltl2_gen_Add" value="Add Row" onClick="addRow('queryrept_grdcltl2_gen')" class="for_smallbutton"></td>
							</tr>
							<tr>
								<td height="25" colspan="10" class="for_tabledata_left">											
									<div id="queryrept_grdcltl2_gen" name="queryrept_grdcltl2_gen" height="300px" width="900px"></div>
								</td>
							</tr>
							<tr>
								<td colspan="10" class="for_tabledata_left">											
									<div id="queryrept_grdcltl2_gen_PagingArea" name="queryrept_grdcltl2_gen_PagingArea"></div>
								</td>
							</tr>
						</table>
					</td>
				</tr>
			</table>
		</td>
	</tr>
	<tr>
		<td>
	<table>
				<tr class="for_tabledata_left">
					<td>
						<input name="qrdf_entryby" type="hidden" id="qrdf_entryby">
						<input name="qrdf_entrydate" type="hidden" id="qrdf_entrydate">
						<input name="qrdf_authby" type="hidden" id="qrdf_authby">
						<input name="qrdf_authdate" type="hidden" id="qrdf_authdate">
						<input name="qrdf_entrystatus" type="hidden" id="qrdf_entrystatus">
						<input name="qrdf_qrytorept" type="hidden" id="qrdf_qrytorept" value="Q">
					</td>
				</tr>
			</table>
		</td>
	</tr>
	</table>-->
	<table>
		<tr> 
			<td class="for_tabledata_right"><label id="lbl_qrdf_module">Module</label></td>
			<td class="for_tabledata_left"><select name="qrdf_module" id="qrdf_module" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="frm_dropdwn"></select>
			</td>
			<td class="for_tabledata_right">
			<label id="lbl_qrdf_prgid">Query ID</label>
			</td>
			<td class="for_tabledata_right">
			<input type="text" name="qrdf_prgid" id="qrdf_prgid" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property" maxlength=200> 
			</td>
			<td class="for_tabledata_left">
			<input type="text" name="qrdf_desc" id="qrdf_desc"  class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
			<td class="for_tabledata_right">
			<label id="lbl_prgid_copy">Query Code For Copy</label>
			<input type="text" name="prgid_copy" id="prgid_copy" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property" maxlength=200 disabled="disabled">
			</td>
			<td class="for_tabledata_right">
			<input type="button" id="copy_query" class="for_smallbutton" value="Copy Query" onClick="copy_query_fun()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
			</td>
		</tr>
		<tr>
			<td class="for_tabledata_right"><label id="lbl_qrdf_mainmenu">In Main Menu</label></td>
			<td class="for_tabledata_left">
			<input name="qrdf_mainmenu" id="qrdf_mainmenu" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
			<td class="for_tabledata_right">
			<label id="lbl_qrdf_submenu_1">In First Level Sub Menu</label>
			</td>
			<td class="for_tabledata_left">
			<input name="qrdf_submenu_1" id="qrdf_submenu_1" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
			<td class="for_tabledata_right" colspan="2">
			<label id="lbl_qrdf_submenu_2">In Second Level Sub Menu</label>
			<input name="qrdf_submenu_2" id="qrdf_submenu_2" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			</td>
		</tr>
		<tr style="display:none">
			<td class="for_tabledata_right">
				<label id="lbl_qrdf_expdata">Allow Export Data To Excel Sheet</label>					
			</td>
			<td class="for_tabledata_left">
				<select name="qrdf_expdata" id="qrdf_expdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				<option value="Y" selected>Yes</option>
				<option value="N">No</option>
				</select>
			</td>
			<td class="for_tabledata_right">		
				<label id="lbl_qrdf_prmappl">Parameter Appl</label>
				</td>
			<td class="for_tabledata_left">
				<select name="qrdf_prmappl" id="qrdf_prmappl" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				<option value="Y" selected>Yes</option>
				<option value="N">No</option>
				</select>
			</td>
		</tr>
		<tr>
			<td class="for_tabledata_right">					
				<label id="lbl_qrdf_staticdynamic">Static Or Dynamic Column Labels</label>
			</td>
			<td class="for_tabledata_left">	
				<select name="qrdf_staticdynamic" id="qrdf_staticdynamic" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				<option value="S" selected>Static</option>
				<option value="D">Dynamic</option>
				</select>
			</td>
			<td class="for_tabledata_right">						
				<label id="lbl_qrdf_dynamictable">Table For Dynamic Column Label</label>
			</td>
			<td class="for_tabledata_left">	
				<input name="qrdf_dynamictable" id="qrdf_dynamictable" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			</td>
		</tr>
		<tr>
			<td  class="for_tabledata_right"><label id="lbl_qrdf_dbprocwithprm">Database Procedure With Parameter</label></td>
			<td class="for_tabledata_left" colspan="6"><textarea name="qrdf_dbprocwithprm"  cols="110"  rows="2" wrap="on" id="qrdf_dbprocwithprm" class="textarea" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
		</tr>
		<tr>
			<td  class="for_tabledata_right"><label id="lbl_qrdf_qrytoexecute">Query To Execute</label></td>
			<td class="for_tabledata_left" colspan="6"><textarea name="qrdf_qrytoexecute" cols="110" rows="4" wrap="ON" id="qrdf_qrytoexecute"  class="textarea" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
		</tr>	
		<tr>
			<td  class="for_tabledata_right"><label id="lbl_qrdf_where">Query 1  To Execute</label></td>
			<td class="for_tabledata_left" colspan="6"><textarea name="qrdf_where"  cols="110"  rows="2" wrap="ON" id="qrdf_where"  class="textarea"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
		</tr>	
		<tr>
			<td  class="for_tabledata_right">
				<label id="lbl_qrdf_orderby">Query 2  To Execute</label>					</td>
			<td class="for_tabledata_left" colspan="6">
				<textarea name="qrdf_orderby"  cols="110"  rows="2"  wrap="ON" id="qrdf_orderby"  class="textarea"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>					</td>
		</tr>	
	</table>
	<table>
		<tr>
			<td class="for_tabledata_left"><label id="lbl_cols" class="tables_heading"><b>Parameters</b></label></td>
			<td class="for_tabledata_right"><input type="button" id="queryrept_prmtl1_gen_Add" name="queryrept_prmtl1_gen_Add" value="Add Row" onClick="addRow('queryrept_prmtl1_gen')" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">&nbsp;<input type="button" id="queryrept_prmtl1_gen_insabv" name="queryrept_prmtl1_gen_insabv" value="Insert Above" onClick="insertAbove('queryrept_prmtl1_gen')" class="for_largebutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" style="display:none"></td>
		</tr>
		<tr>
			<td colspan="10" class="for_tabledata_left">											
				<div id="queryrept_prmtl1_gen" name="queryrept_prmtl1_gen" height="200px" width="1100px"></div>										
				<div id="queryrept_prmtl1_gen_PagingArea" name="queryrept_prmtl1_gen_PagingArea"></div>
			</td>
		</tr>
		<tr style="display:none">
			<td>
			</td>
			<td align="center">
				<label id="lbl_qrgc_colwidth1">Width</label>
			</td>
			<td align="center">
				<label id="lbl_qrgc_colalign1">Align</label>
			</td>
			<td align="center">
				<label id="lbl_qrgc_coltype1">Type</label>
			</td>
			<td align="center">
				<label id="lbl_qrgc_colsplitat1">Split At</label>
			</td>
			<td align="right">
				<label id="lbl_qrgc_colpstoothqry1">Pass To Another Query</label>
			</td>
			<td align="center">
				<label id="lbl_qrgc_aggregatefun1">Aggregate Function</label>
			</td>
		</tr>
		<tr class="for_tabledata_right" style="display:none">
			<td class="for_tabledata_right"><label id="lbl_default">Default</label></td>
			<td class="for_tabledata_left">
				<input type="text" name="qrgc_colwidth1" id="qrgc_colwidth1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">				
			</td>
			<td>
				<select name="qrgc_colalignl" id="qrgc_colalignl" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">
				<option value="L">Left</option>
				<option value="C">Center</option>
				<option value="R">Right</option>
				</select>
			</td>
			<td>
				<select name="qrgc_coltype1" id="qrgc_coltype1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">
				<option value="varchar2">Varchar2</option>
				<option value="number">Number</option>
				<option value="date">Date</option>
				<option value="real">Real</option>
				</select>
			</td>
			<td>
				<select type="text" name="qrgc_colsplitat1" id="qrgc_colsplitat1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property"> 
				<option value="Y">Yes</option>
				<option value="N">No</option>
				</select>
			</td>
			<td>
				<select name="qrgc_colpstoothqry1" id="qrgc_colpstoothqry1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="largecodechar_property">
				<option value="Y">Yes</option>
				<option value="N">No</option>
				</select>
			</td>
			<td>
				<select name="qrgc_aggregatefun1" id="qrgc_aggregatefun1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="largecodechar_property">
				<option value="S">Sum</option>
				<option value="A">Avg</option>
				<option value="C">Count</option>
				<option value="M">Min</option>
				<option value="X">Max</option>
				<option value="N">None</option>
				</select>
			</td>
		  </tr>
	</table>
	<table>
		<tr>
		<td  class="for_tabledata_left"><label id="lbl_cols" class="tables_heading"><b>Columns</b></label></td>
		<td class="for_tabledata_right"><input type="button" id="queryrept_grdcltl2_gen_Add" name="queryrept_grdcltl2_gen_Add" value="Add Row" onClick="addRow('queryrept_grdcltl2_gen')" class="for_smallbutton"></td>
		</tr>
		<tr>
			<td colspan="10" class="for_tabledata_left">											
				<div id="queryrept_grdcltl2_gen" name="queryrept_grdcltl2_gen" height="300px" width="1100px"></div>											
				<div id="queryrept_grdcltl2_gen_PagingArea" name="queryrept_grdcltl2_gen_PagingArea"></div>
			</td>
		</tr>
	</table>
	<table>
		<tr class="for_tabledata_left">
			<td>
				<input name="qrdf_entryby" type="hidden" id="qrdf_entryby">
				<input name="qrdf_entrydate" type="hidden" id="qrdf_entrydate">
				<input name="qrdf_authby" type="hidden" id="qrdf_authby">
				<input name="qrdf_authdate" type="hidden" id="qrdf_authdate">
				<input name="qrdf_entrystatus" type="hidden" id="qrdf_entrystatus">
				<input name="qrdf_qrytorept" type="hidden" id="qrdf_qrytorept" value="Q">
			</td>
		</tr>
	</table>
	</center>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab"></table>
	</form>
	</body>
	</center>
</html>  
